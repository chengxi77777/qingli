package com.qingli.user.service;

import com.qingli.common.exception.BusinessException;
import com.qingli.user.entity.MongoUser;
import lombok.RequiredArgsConstructor;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class MongoUserService {

    private final MongoTemplate mongoTemplate;
    private final PasswordEncoder passwordEncoder;

    public MongoUser register(String username, String password, String nickname,
                              String studentId, Long majorId, String majorName,
                              Long classId, String className, Integer grade) {
        // 检查用户名是否已存在
        Query query = new Query(Criteria.where("username").is(username));
        if (mongoTemplate.exists(query, MongoUser.class)) {
            throw new BusinessException("用户名已存在");
        }
        // 检查学号是否已存在
        Query studentQuery = new Query(Criteria.where("studentId").is(studentId));
        if (mongoTemplate.exists(studentQuery, MongoUser.class)) {
            throw new BusinessException("该学号已被注册");
        }
        MongoUser user = new MongoUser();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(password));
        user.setNickname(nickname != null && !nickname.isBlank() ? nickname : "青鲤用户");
        user.setAvatarUrl("");
        user.setStudentId(studentId);
        user.setMajorId(majorId);
        user.setMajorName(majorName);
        user.setClassId(classId);
        user.setClassName(className);
        user.setGrade(grade);
        user.setStatus(1);
        user.setCreatedAt(LocalDateTime.now());
        user.setUpdatedAt(LocalDateTime.now());
        return mongoTemplate.save(user);
    }

    public MongoUser login(String username, String password) {
        Query query = new Query(Criteria.where("username").is(username));
        MongoUser user = mongoTemplate.findOne(query, MongoUser.class);
        if (user == null || !passwordEncoder.matches(password, user.getPassword())) {
            throw new BusinessException(401, "用户名或密码错误");
        }
        if (user.getStatus() != null && user.getStatus() == 0) {
            throw new BusinessException(403, "账号已被禁用");
        }
        return user;
    }

    public MongoUser getById(String id) {
        return mongoTemplate.findById(id, MongoUser.class);
    }

    public MongoUser getByUsername(String username) {
        Query query = new Query(Criteria.where("username").is(username));
        return mongoTemplate.findOne(query, MongoUser.class);
    }

    public MongoUser updateUser(MongoUser user) {
        user.setUpdatedAt(LocalDateTime.now());
        return mongoTemplate.save(user);
    }
}
