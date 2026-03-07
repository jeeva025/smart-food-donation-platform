package com.fooddonation.dto.auth;

import com.fooddonation.entity.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private Role role;
    private String phone;
    private String address;
    private java.math.BigDecimal latitude;
    private java.math.BigDecimal longitude;
}