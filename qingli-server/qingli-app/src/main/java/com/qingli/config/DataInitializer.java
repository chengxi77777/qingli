package com.qingli.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * 数据初始化器 - 启动时自动创建表和初始化默认数据
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final JdbcTemplate jdbcTemplate;
    private final PasswordEncoder passwordEncoder;
    private final MongoTemplate mongoTemplate;

    @Override
    public void run(String... args) {
        log.info("开始初始化数据库...");
        createTables();
        initDefaultData();
        initMongoDB();
        log.info("数据库初始化完成");
    }

    private void createTables() {
        // 系统配置表
        jdbcTemplate.execute("""
                CREATE TABLE IF NOT EXISTS sys_config (
                    id BIGINT AUTO_INCREMENT PRIMARY KEY,
                    config_key VARCHAR(100) NOT NULL UNIQUE COMMENT '配置键',
                    config_value VARCHAR(500) NOT NULL COMMENT '配置值',
                    remark VARCHAR(200) DEFAULT '' COMMENT '备注',
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='系统配置表'
                """);

        // 用户表
        jdbcTemplate.execute("""
                CREATE TABLE IF NOT EXISTS user (
                    id BIGINT AUTO_INCREMENT PRIMARY KEY,
                    openid VARCHAR(64) DEFAULT NULL UNIQUE COMMENT '微信openid',
                    unionid VARCHAR(64) DEFAULT NULL COMMENT '微信unionid',
                    nickname VARCHAR(50) DEFAULT '青鲤用户' COMMENT '昵称',
                    avatar_url VARCHAR(500) DEFAULT '' COMMENT '头像',
                    phone VARCHAR(20) DEFAULT NULL COMMENT '手机号',
                    school_id BIGINT DEFAULT NULL COMMENT '学校ID',
                    major VARCHAR(50) DEFAULT '' COMMENT '专业',
                    enrollment_year SMALLINT DEFAULT NULL COMMENT '入学年份',
                    bio VARCHAR(200) DEFAULT '' COMMENT '个人简介',
                    status INT DEFAULT 1 COMMENT '状态 1正常 0禁用',
                    deleted INT DEFAULT 0 COMMENT '逻辑删除',
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表'
                """);

        // 管理员表
        jdbcTemplate.execute("""
                CREATE TABLE IF NOT EXISTS admin_user (
                    id BIGINT AUTO_INCREMENT PRIMARY KEY,
                    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
                    password VARCHAR(200) NOT NULL COMMENT '密码(BCrypt)',
                    nickname VARCHAR(50) DEFAULT '管理员' COMMENT '昵称',
                    role VARCHAR(20) DEFAULT 'ADMIN' COMMENT '角色',
                    status INT DEFAULT 1 COMMENT '状态 1正常 0禁用',
                    password_changed INT DEFAULT 0 COMMENT '是否已修改初始密码 0否 1是',
                    deleted INT DEFAULT 0 COMMENT '逻辑删除',
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='管理员表'
                """);

        // 兼容旧表：补充 password_changed 列
        addColumnIfNotExists("admin_user", "password_changed",
                "INT DEFAULT 0 COMMENT '是否已修改初始密码 0否 1是' AFTER status");

        // 专业表
        jdbcTemplate.execute("""
                CREATE TABLE IF NOT EXISTS major_info (
                    id BIGINT AUTO_INCREMENT PRIMARY KEY,
                    name VARCHAR(100) NOT NULL UNIQUE COMMENT '专业名称',
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='专业表'
                """);

        // 班级表
        jdbcTemplate.execute("""
                CREATE TABLE IF NOT EXISTS class_info (
                    id BIGINT AUTO_INCREMENT PRIMARY KEY,
                    name VARCHAR(100) NOT NULL COMMENT '班级名称',
                    major_id BIGINT NOT NULL COMMENT '所属专业ID',
                    grade INT NOT NULL COMMENT '年级(如2024)',
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    UNIQUE KEY uk_name_major_grade (name, major_id, grade)
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='班级表'
                """);

        // 年级表
        jdbcTemplate.execute("""
                CREATE TABLE IF NOT EXISTS grade_info (
                    id BIGINT AUTO_INCREMENT PRIMARY KEY,
                    year INT NOT NULL UNIQUE COMMENT '年级(入学年份，如2024)',
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='年级表'
                """);

        log.info("数据表检查/创建完成");
    }

    /**
     * 安全添加列 - 如果列不存在则添加
     */
    private void addColumnIfNotExists(String table, String column, String definition) {
        Integer count = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?",
                Integer.class, table, column);
        if (count == null || count == 0) {
            jdbcTemplate.execute("ALTER TABLE " + table + " ADD COLUMN " + column + " " + definition);
            log.info("表 {} 添加列 {}", table, column);
        }
    }

    private void initDefaultData() {
        // 初始化系统配置 - 跳转地址
        upsertConfig("redirect_url_pc", "http://localhost:10010", "PC端地址");
        upsertConfig("redirect_url_mobile", "http://localhost:10086", "移动端H5地址");
        upsertConfig("redirect_url_admin", "http://localhost:10020", "管理后台地址");

        // 初始化系统配置 - MongoDB连接
        upsertConfig("mongodb_host", "localhost", "MongoDB主机地址");
        upsertConfig("mongodb_port", "27017", "MongoDB端口");
        upsertConfig("mongodb_database", "qingli", "MongoDB数据库名");
        upsertConfig("mongodb_username", "", "MongoDB用户名(默认无)");
        upsertConfig("mongodb_password", "", "MongoDB密码(默认无)");

        // 初始化默认管理员（如果不存在）
        Integer adminCount = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM admin_user WHERE username = 'admin'", Integer.class);
        if (adminCount == null || adminCount == 0) {
            String encodedPassword = passwordEncoder.encode("admin123");
            jdbcTemplate.update(
                    "INSERT INTO admin_user (username, password, nickname, role, status) VALUES (?, ?, ?, ?, ?)",
                    "admin", encodedPassword, "超级管理员", "SUPER_ADMIN", 1);
            log.info("默认管理员账号已创建 -> admin / admin123");
        }
    }

    private void upsertConfig(String key, String value, String remark) {
        jdbcTemplate.update("""
                INSERT INTO sys_config (config_key, config_value, remark)
                VALUES (?, ?, ?)
                ON DUPLICATE KEY UPDATE config_value = VALUES(config_value)
                """, key, value, remark);
    }

    private void initMongoDB() {
        try {
            // 创建默认集合（如果不存在），MongoDB 会自动创建数据库
            String[] collections = {"users", "posts", "comments", "messages", "notifications"};
            for (String name : collections) {
                if (!mongoTemplate.collectionExists(name)) {
                    mongoTemplate.createCollection(name);
                    log.info("MongoDB 集合已创建: {}", name);
                }
            }
            log.info("MongoDB 初始化完成, 数据库: {}", mongoTemplate.getDb().getName());
        } catch (Exception e) {
            log.warn("MongoDB 初始化失败(不影响启动): {}", e.getMessage());
        }
    }
}
