package com.qingli.user.entity;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@Document(collection = "users")
public class MongoUser {
    @Id
    private String id;
    @Indexed(unique = true)
    private String username;
    private String password;
    private String nickname;
    private String avatarUrl;
    private String phone;
    private String studentId;      // 学号
    private Long majorId;          // 专业ID
    private String majorName;      // 专业名称（冗余）
    private Long classId;          // 班级ID
    private String className;      // 班级名称（冗余）
    private Integer grade;         // 年级
    private String school;
    private String bio;
    private Integer status; // 1正常 0禁用
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
