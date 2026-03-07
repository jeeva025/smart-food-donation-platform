package com.fooddonation.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AdminUserDTO {
    private Long id;
    private String name;
    private String email;
    private String role;
    private boolean enabled;
}