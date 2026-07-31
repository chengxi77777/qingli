package com.qingli.config;

import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cache.concurrent.ConcurrentMapCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

/**
 * 开发环境缓存配置，使用JVM内存缓存替代Redis
 */
@Configuration
@EnableCaching
@Profile("dev")
public class DevCacheConfig {

    @Bean
    public CacheManager cacheManager() {
        return new ConcurrentMapCacheManager("user", "hot_posts", "campus_info", "sys_config");
    }
}
