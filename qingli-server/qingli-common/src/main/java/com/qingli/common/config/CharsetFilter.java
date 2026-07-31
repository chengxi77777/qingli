package com.qingli.common.config;

import jakarta.servlet.*;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.io.IOException;

/**
 * 全局字符编码过滤器 - 强制所有请求和响应使用 UTF-8
 * 优先级最高，确保在所有其他 Filter 之前执行
 */
@Component
@Order(Ordered.HIGHEST_PRECEDENCE)
public class CharsetFilter implements Filter {

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        request.setCharacterEncoding("UTF-8");
        response.setCharacterEncoding("UTF-8");
        chain.doFilter(request, response);
    }
}
