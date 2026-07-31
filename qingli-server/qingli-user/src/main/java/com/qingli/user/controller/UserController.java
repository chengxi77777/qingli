package com.qingli.user.controller;

import com.qingli.common.exception.BusinessException;
import com.qingli.common.response.Result;
import com.qingli.user.entity.MongoUser;
import com.qingli.user.service.MongoUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserController {

    private final MongoUserService mongoUserService;

    @GetMapping("/me")
    public Result<Map<String, Object>> me() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        // 通过 username 查找（JWT subject 是 username）
        MongoUser user = mongoUserService.getByUsername(username);
        if (user == null) throw new BusinessException(404, "用户不存在");
        return Result.ok(toMap(user));
    }

    @PutMapping("/me")
    public Result<Map<String, Object>> updateMe(@RequestBody Map<String, Object> updates) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        MongoUser user = mongoUserService.getByUsername(username);
        if (user == null) throw new BusinessException(404, "用户不存在");

        if (updates.containsKey("nickname")) user.setNickname((String) updates.get("nickname"));
        if (updates.containsKey("avatarUrl")) user.setAvatarUrl((String) updates.get("avatarUrl"));
        if (updates.containsKey("phone")) user.setPhone((String) updates.get("phone"));
        if (updates.containsKey("school")) user.setSchool((String) updates.get("school"));
        if (updates.containsKey("bio")) user.setBio((String) updates.get("bio"));

        mongoUserService.updateUser(user);
        return Result.ok(toMap(user));
    }

    private Map<String, Object> toMap(MongoUser u) {
        return Map.ofEntries(
                Map.entry("id", u.getId()),
                Map.entry("username", u.getUsername()),
                Map.entry("nickname", u.getNickname() != null ? u.getNickname() : ""),
                Map.entry("avatarUrl", u.getAvatarUrl() != null ? u.getAvatarUrl() : ""),
                Map.entry("phone", u.getPhone() != null ? u.getPhone() : ""),
                Map.entry("studentId", u.getStudentId() != null ? u.getStudentId() : ""),
                Map.entry("majorName", u.getMajorName() != null ? u.getMajorName() : ""),
                Map.entry("className", u.getClassName() != null ? u.getClassName() : ""),
                Map.entry("grade", u.getGrade() != null ? u.getGrade() : 0),
                Map.entry("school", u.getSchool() != null ? u.getSchool() : ""),
                Map.entry("bio", u.getBio() != null ? u.getBio() : "")
        );
    }
}
