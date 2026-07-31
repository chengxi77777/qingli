package com.qingli.common.config;

import com.mongodb.ConnectionString;
import com.mongodb.MongoClientSettings;
import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import com.qingli.common.service.SysConfigService;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.mongodb.core.MongoTemplate;

@Configuration
@RequiredArgsConstructor
public class MongoConfig {

    private final SysConfigService sysConfigService;

    @Bean
    public MongoClient mongoClient() {
        String host = getOrDefault("mongodb_host", "localhost");
        String port = getOrDefault("mongodb_port", "27017");
        String database = getOrDefault("mongodb_database", "qingli");
        String username = sysConfigService.getValue("mongodb_username");
        String password = sysConfigService.getValue("mongodb_password");

        String uri;
        if (username != null && !username.isBlank() && password != null && !password.isBlank()) {
            uri = String.format("mongodb://%s:%s@%s:%s/%s", username, password, host, port, database);
        } else {
            uri = String.format("mongodb://%s:%s/%s", host, port, database);
        }

        MongoClientSettings settings = MongoClientSettings.builder()
                .applyConnectionString(new ConnectionString(uri))
                .build();
        return MongoClients.create(settings);
    }

    @Bean
    public MongoTemplate mongoTemplate(MongoClient mongoClient) {
        String database = getOrDefault("mongodb_database", "qingli");
        return new MongoTemplate(mongoClient, database);
    }

    private String getOrDefault(String key, String defaultValue) {
        String value = sysConfigService.getValue(key);
        return (value != null && !value.isBlank()) ? value : defaultValue;
    }
}
