package com.qingli.common.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@TableName("class_info")
public class ClassInfo {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String name;
    private Long majorId;
    private Integer grade;
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
}
