package com.qingli.common.controller;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.qingli.common.entity.SysConfig;
import com.qingli.common.mapper.SysConfigMapper;
import com.qingli.common.response.Result;
import com.qingli.common.service.SysConfigService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.net.InetSocketAddress;
import java.net.Socket;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/config")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN') or hasRole('SUPER_ADMIN')")
public class AdminConfigController {

    private final SysConfigMapper sysConfigMapper;
    private final SysConfigService sysConfigService;

    @GetMapping("/list")
    public Result<List<SysConfig>> list() {
        List<SysConfig> configs = sysConfigMapper.selectList(
                new LambdaQueryWrapper<SysConfig>().orderByAsc(SysConfig::getId));
        return Result.ok(configs);
    }

    @PutMapping("/update")
    @CacheEvict(value = "sys_config", allEntries = true)
    public Result<Void> update(@Valid @RequestBody UpdateConfigRequest req) {
        SysConfig config = sysConfigMapper.selectOne(
                new LambdaQueryWrapper<SysConfig>().eq(SysConfig::getConfigKey, req.getConfigKey()));
        if (config == null) {
            return Result.fail("配置项不存在");
        }
        config.setConfigValue(req.getConfigValue());
        sysConfigMapper.updateById(config);
        return Result.ok();
    }

    @Data
    public static class UpdateConfigRequest {
        @NotBlank(message = "配置键不能为空")
        private String configKey;
        private String configValue = "";
    }

    @PostMapping("/test-mongodb")
    public Result<Map<String, Object>> testMongodb() {
        String host = sysConfigService.getValue("mongodb_host");
        String portStr = sysConfigService.getValue("mongodb_port");
        if (host == null || host.isBlank()) host = "localhost";
        int port;
        try {
            port = Integer.parseInt(portStr);
        } catch (Exception e) {
            port = 27017;
        }
        try (Socket socket = new Socket()) {
            socket.connect(new InetSocketAddress(host, port), 3000);
            return Result.ok(Map.of("success", true, "message", "连接成功 (" + host + ":" + port + ")"));
        } catch (Exception e) {
            return Result.ok(Map.of("success", false, "message", "连接失败: " + e.getMessage()));
        }
    }
}
