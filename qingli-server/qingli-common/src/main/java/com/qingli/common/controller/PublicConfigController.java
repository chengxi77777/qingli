package com.qingli.common.controller;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.qingli.common.entity.ClassInfo;
import com.qingli.common.entity.GradeInfo;
import com.qingli.common.entity.MajorInfo;
import com.qingli.common.mapper.ClassInfoMapper;
import com.qingli.common.mapper.GradeInfoMapper;
import com.qingli.common.mapper.MajorInfoMapper;
import com.qingli.common.response.Result;
import com.qingli.common.service.SysConfigService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class PublicConfigController {

    private final SysConfigService sysConfigService;
    private final MajorInfoMapper majorInfoMapper;
    private final ClassInfoMapper classInfoMapper;
    private final GradeInfoMapper gradeInfoMapper;

    @GetMapping("/redirect-urls")
    public Result<Map<String, String>> getRedirectUrls() {
        Map<String, String> urls = new HashMap<>();
        urls.put("pc", sysConfigService.getValue("redirect_url_pc"));
        urls.put("mobile", sysConfigService.getValue("redirect_url_mobile"));
        return Result.ok(urls);
    }

    @GetMapping("/majors")
    public Result<List<MajorInfo>> getMajors() {
        return Result.ok(majorInfoMapper.selectList(
                new LambdaQueryWrapper<MajorInfo>().orderByAsc(MajorInfo::getId)));
    }

    @GetMapping("/grades")
    public Result<List<GradeInfo>> getGrades() {
        return Result.ok(gradeInfoMapper.selectList(
                new LambdaQueryWrapper<GradeInfo>().orderByDesc(GradeInfo::getYear)));
    }

    @GetMapping("/classes")
    public Result<List<ClassInfo>> getClasses(@RequestParam(required = false) Long majorId,
                                               @RequestParam(required = false) Integer grade) {
        LambdaQueryWrapper<ClassInfo> wrapper = new LambdaQueryWrapper<ClassInfo>()
                .eq(majorId != null, ClassInfo::getMajorId, majorId)
                .eq(grade != null, ClassInfo::getGrade, grade)
                .orderByAsc(ClassInfo::getId);
        return Result.ok(classInfoMapper.selectList(wrapper));
    }
}
