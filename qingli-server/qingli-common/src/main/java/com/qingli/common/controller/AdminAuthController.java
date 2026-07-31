package com.qingli.common.controller;

import com.qingli.common.entity.AdminUser;
import com.qingli.common.exception.BusinessException;
import com.qingli.common.response.Result;
import com.qingli.common.security.JwtTokenProvider;
import com.qingli.common.service.AdminUserService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AdminAuthController {

    private final AdminUserService adminUserService;
    private final JwtTokenProvider jwtTokenProvider;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/admin-login")
    public Result<Map<String, Object>> adminLogin(@Valid @RequestBody AdminLoginRequest req) {
        AdminUser admin = adminUserService.getByUsername(req.getUsername());
        if (admin == null || !passwordEncoder.matches(req.getPassword(), admin.getPassword())) {
            throw new BusinessException(401, "用户名或密码错误");
        }
        if (admin.getStatus() != 1) {
            throw new BusinessException(403, "账号已被禁用");
        }
        String token = jwtTokenProvider.generateToken(admin.getId(), admin.getUsername(),
                List.of("ROLE_ADMIN"));
        return Result.ok(Map.of(
                "token", token,
                "nickname", admin.getNickname(),
                "role", admin.getRole(),
                "passwordChanged", admin.getPasswordChanged() != null && admin.getPasswordChanged() == 1
        ));
    }

    @PostMapping("/admin-change-password")
    public Result<Void> changePassword(@Valid @RequestBody ChangePasswordRequest req) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        AdminUser admin = adminUserService.getByUsername(username);
        if (admin == null) {
            throw new BusinessException(401, "用户不存在");
        }
        if (!passwordEncoder.matches(req.getOldPassword(), admin.getPassword())) {
            throw new BusinessException(400, "原密码错误");
        }
        admin.setPassword(passwordEncoder.encode(req.getNewPassword()));
        admin.setPasswordChanged(1);
        adminUserService.updateById(admin);
        return Result.ok();
    }

    @Data
    public static class AdminLoginRequest {
        @NotBlank(message = "用户名不能为空")
        private String username;
        @NotBlank(message = "密码不能为空")
        private String password;
    }

    @Data
    public static class ChangePasswordRequest {
        @NotBlank(message = "原密码不能为空")
        private String oldPassword;
        @NotBlank(message = "新密码不能为空")
        @Size(min = 6, max = 32, message = "密码长度6-32位")
        private String newPassword;
    }
}
