-- 系统配置表
CREATE TABLE IF NOT EXISTS sys_config (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    config_key VARCHAR(100) NOT NULL UNIQUE COMMENT '配置键',
    config_value VARCHAR(500) NOT NULL COMMENT '配置值',
    remark VARCHAR(200) DEFAULT '' COMMENT '备注',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='系统配置表';

-- 用户表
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 管理员表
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='管理员表';

-- 初始化系统配置
INSERT INTO sys_config (config_key, config_value, remark) VALUES
('redirect_url_pc', 'http://localhost:10010', 'PC端地址'),
('redirect_url_mobile', 'http://localhost:10086', '移动端H5地址'),
('redirect_url_admin', 'http://localhost:10020', '管理后台地址'),
('mongodb_host', 'localhost', 'MongoDB主机地址'),
('mongodb_port', '27017', 'MongoDB端口'),
('mongodb_database', 'qingli', 'MongoDB数据库名'),
('mongodb_username', '', 'MongoDB用户名(默认无)'),
('mongodb_password', '', 'MongoDB密码(默认无)')
ON DUPLICATE KEY UPDATE config_value = VALUES(config_value);
