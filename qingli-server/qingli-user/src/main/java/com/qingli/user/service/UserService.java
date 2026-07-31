package com.qingli.user.service;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.qingli.user.entity.User;
import com.qingli.user.mapper.UserMapper;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

@Service
public class UserService extends ServiceImpl<UserMapper, User> {

    @Cacheable(value = "user", key = "#id", unless = "#result == null")
    public User getById(Long id) {
        return super.getById(id);
    }

    @CacheEvict(value = "user", key = "#user.id")
    public boolean updateUser(User user) {
        return updateById(user);
    }

    public User getByOpenid(String openid) {
        return lambdaQuery().eq(User::getOpenid, openid).one();
    }
}
