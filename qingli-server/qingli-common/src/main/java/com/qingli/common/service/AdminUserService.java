package com.qingli.common.service;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.qingli.common.entity.AdminUser;
import com.qingli.common.mapper.AdminUserMapper;
import org.springframework.stereotype.Service;

@Service
public class AdminUserService extends ServiceImpl<AdminUserMapper, AdminUser> {

    public AdminUser getByUsername(String username) {
        return lambdaQuery().eq(AdminUser::getUsername, username).one();
    }
}
