package com.qingli.common.controller;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.qingli.common.entity.ClassInfo;
import com.qingli.common.entity.GradeInfo;
import com.qingli.common.entity.MajorInfo;
import com.qingli.common.exception.BusinessException;
import com.qingli.common.mapper.ClassInfoMapper;
import com.qingli.common.mapper.GradeInfoMapper;
import com.qingli.common.mapper.MajorInfoMapper;
import com.qingli.common.response.Result;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/academic")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN') or hasRole('SUPER_ADMIN')")
public class AdminAcademicController {

    private final MajorInfoMapper majorInfoMapper;
    private final ClassInfoMapper classInfoMapper;
    private final GradeInfoMapper gradeInfoMapper;

    // ===== 年级管理 =====

    @GetMapping("/grades")
    public Result<List<GradeInfo>> listGrades() {
        return Result.ok(gradeInfoMapper.selectList(
                new LambdaQueryWrapper<GradeInfo>().orderByDesc(GradeInfo::getYear)));
    }

    @PostMapping("/grades")
    public Result<Void> addGrade(@Valid @RequestBody GradeRequest req) {
        Long count = gradeInfoMapper.selectCount(
                new LambdaQueryWrapper<GradeInfo>().eq(GradeInfo::getYear, req.getYear()));
        if (count > 0) throw new BusinessException("该年级已存在");
        GradeInfo grade = new GradeInfo();
        grade.setYear(req.getYear());
        gradeInfoMapper.insert(grade);
        return Result.ok();
    }

    @DeleteMapping("/grades/{id}")
    public Result<Void> deleteGrade(@PathVariable Long id) {
        GradeInfo grade = gradeInfoMapper.selectById(id);
        if (grade != null) {
            Long classCount = classInfoMapper.selectCount(
                    new LambdaQueryWrapper<ClassInfo>().eq(ClassInfo::getGrade, grade.getYear()));
            if (classCount > 0) throw new BusinessException("该年级下还有班级，无法删除");
        }
        gradeInfoMapper.deleteById(id);
        return Result.ok();
    }

    // ===== 专业管理 =====

    @GetMapping("/majors")
    public Result<List<MajorInfo>> listMajors() {
        return Result.ok(majorInfoMapper.selectList(
                new LambdaQueryWrapper<MajorInfo>().orderByAsc(MajorInfo::getId)));
    }

    @PostMapping("/majors")
    public Result<Void> addMajor(@Valid @RequestBody MajorRequest req) {
        Long count = majorInfoMapper.selectCount(
                new LambdaQueryWrapper<MajorInfo>().eq(MajorInfo::getName, req.getName()));
        if (count > 0) throw new BusinessException("专业名称已存在");
        MajorInfo major = new MajorInfo();
        major.setName(req.getName());
        majorInfoMapper.insert(major);
        return Result.ok();
    }

    @DeleteMapping("/majors/{id}")
    public Result<Void> deleteMajor(@PathVariable Long id) {
        Long classCount = classInfoMapper.selectCount(
                new LambdaQueryWrapper<ClassInfo>().eq(ClassInfo::getMajorId, id));
        if (classCount > 0) throw new BusinessException("该专业下还有班级，无法删除");
        majorInfoMapper.deleteById(id);
        return Result.ok();
    }

    // ===== 班级管理 =====

    @GetMapping("/classes")
    public Result<List<ClassInfo>> listClasses(@RequestParam(required = false) Long majorId) {
        LambdaQueryWrapper<ClassInfo> wrapper = new LambdaQueryWrapper<ClassInfo>()
                .eq(majorId != null, ClassInfo::getMajorId, majorId)
                .orderByDesc(ClassInfo::getGrade)
                .orderByAsc(ClassInfo::getId);
        return Result.ok(classInfoMapper.selectList(wrapper));
    }

    @PostMapping("/classes")
    public Result<Void> addClass(@Valid @RequestBody ClassRequest req) {
        ClassInfo cls = new ClassInfo();
        cls.setName(req.getName());
        cls.setMajorId(req.getMajorId());
        cls.setGrade(req.getGrade());
        classInfoMapper.insert(cls);
        return Result.ok();
    }

    @DeleteMapping("/classes/{id}")
    public Result<Void> deleteClass(@PathVariable Long id) {
        classInfoMapper.deleteById(id);
        return Result.ok();
    }

    // ===== 批量导入 =====

    @PostMapping("/import/majors")
    public Result<Map<String, Object>> importMajors(@RequestBody List<String> names) {
        int success = 0, skip = 0;
        for (String name : names) {
            if (name == null || name.isBlank()) continue;
            String trimmed = name.trim();
            Long count = majorInfoMapper.selectCount(
                    new LambdaQueryWrapper<MajorInfo>().eq(MajorInfo::getName, trimmed));
            if (count > 0) { skip++; continue; }
            MajorInfo major = new MajorInfo();
            major.setName(trimmed);
            majorInfoMapper.insert(major);
            success++;
        }
        return Result.ok(Map.of("success", success, "skip", skip));
    }

    @PostMapping("/import/grades")
    public Result<Map<String, Object>> importGrades(@RequestBody List<Integer> years) {
        int success = 0, skip = 0;
        for (Integer year : years) {
            if (year == null || year < 2000 || year > 2100) continue;
            Long count = gradeInfoMapper.selectCount(
                    new LambdaQueryWrapper<GradeInfo>().eq(GradeInfo::getYear, year));
            if (count > 0) { skip++; continue; }
            GradeInfo grade = new GradeInfo();
            grade.setYear(year);
            gradeInfoMapper.insert(grade);
            success++;
        }
        return Result.ok(Map.of("success", success, "skip", skip));
    }

    @PostMapping("/import/classes")
    public Result<Map<String, Object>> importClasses(@RequestBody List<ClassImportItem> items) {
        int success = 0;
        List<String> errors = new ArrayList<>();
        for (int i = 0; i < items.size(); i++) {
            ClassImportItem item = items.get(i);
            if (item.getMajorName() == null || item.getClassName() == null || item.getGrade() == null) {
                errors.add("第" + (i + 1) + "行: 数据不完整");
                continue;
            }
            // 查找专业
            MajorInfo major = majorInfoMapper.selectOne(
                    new LambdaQueryWrapper<MajorInfo>().eq(MajorInfo::getName, item.getMajorName().trim()));
            if (major == null) {
                errors.add("第" + (i + 1) + "行: 专业\"" + item.getMajorName() + "\"不存在");
                continue;
            }
            ClassInfo cls = new ClassInfo();
            cls.setName(item.getClassName().trim());
            cls.setMajorId(major.getId());
            cls.setGrade(item.getGrade());
            try {
                classInfoMapper.insert(cls);
                success++;
            } catch (Exception e) {
                errors.add("第" + (i + 1) + "行: 班级已存在或插入失败");
            }
        }
        return Result.ok(Map.of("success", success, "errors", errors));
    }

    @Data
    public static class MajorRequest {
        @NotBlank(message = "专业名称不能为空")
        private String name;
    }

    @Data
    public static class ClassRequest {
        @NotBlank(message = "班级名称不能为空")
        private String name;
        @NotNull(message = "专业ID不能为空")
        private Long majorId;
        @NotNull(message = "年级不能为空")
        private Integer grade;
    }

    @Data
    public static class GradeRequest {
        @NotNull(message = "年级不能为空")
        private Integer year;
    }

    @Data
    public static class ClassImportItem {
        private String majorName;
        private String className;
        private Integer grade;
    }
}
