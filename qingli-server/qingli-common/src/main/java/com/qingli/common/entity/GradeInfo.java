package com.qingli.common.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@TableName("grade_info")
public class GradeInfo {
    @TableId(type = IdType.AUTO)
    private Long id;
    private Integer year;
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
}
