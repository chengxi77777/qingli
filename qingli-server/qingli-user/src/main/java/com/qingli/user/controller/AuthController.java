package com.qingli.user.controller;

import com.qingli.common.entity.ClassInfo;
import com.qingli.common.entity.MajorInfo;
import com.qingli.common.mapper.ClassInfoMapper;
import com.qingli.common.mapper.MajorInfoMapper;
import com.qingli.common.response.Result;
import com.qingli.common.security.JwtTokenProvider;
import com.qingli.user.entity.MongoUser;
import com.qingli.user.service.MongoUserService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final MongoUserService mongoUserService;
    private final JwtTokenProvider jwtTokenProvider;
    private final MajorInfoMapper majorInfoMapper;
    private final ClassInfoMapper classInfoMapper;

    @PostMapping("/register")
    public Result<Map<String, Object>> register(@Valid @RequestBody RegisterRequest req) {
        // 查询专业和班级名称
        MajorInfo major = majorInfoMapper.selectById(req.getMajorId());
        String majorName = major != null ? major.getName() : "";
        ClassInfo cls = classInfoMapper.selectById(req.getClassId());
        String className = cls != null ? cls.getName() : "";

        MongoUser user = mongoUserService.register(
                req.getUsername(), req.getPassword(), req.getNickname(),
                req.getStudentId(), req.getMajorId(), majorName,
                req.getClassId(), className, req.getGrade());

        String token = jwtTokenProvider.generateToken(user.getId(), user.getUsername(), List.of("ROLE_USER"));
        return Result.ok(Map.of(
                "token", token,
                "userId", user.getId(),
                "nickname", user.getNickname()
        ));
    }

    @PostMapping("/login")
    public Result<Map<String, Object>> login(@Valid @RequestBody LoginRequest req) {
        MongoUser user = mongoUserService.login(req.getUsername(), req.getPassword());
        String token = jwtTokenProvider.generateToken(user.getId(), user.getUsername(), List.of("ROLE_USER"));
        return Result.ok(Map.of(
                "token", token,
                "userId", user.getId(),
                "nickname", user.getNickname()
        ));
    }

    @Data
    public static class RegisterRequest {
        @NotBlank(message = "用户名不能为空")
        @Size(min = 3, max = 20, message = "用户名长度3-20位")
        private String username;
        @NotBlank(message = "密码不能为空")
        @Size(min = 6, max = 32, message = "密码长度6-32位")
        private String password;
        private String nickname;
        @NotBlank(message = "学号不能为空")
        private String studentId;
        @NotNull(message = "请选择专业")
        private Long majorId;
        @NotNull(message = "请选择班级")
        private Long classId;
        @NotNull(message = "请选择年级")
        private Integer grade;
    }

    @Data
    public static class LoginRequest {
        @NotBlank(message = "用户名不能为空")
        private String username;
        @NotBlank(message = "密码不能为空")
        private String password;
    }
}
