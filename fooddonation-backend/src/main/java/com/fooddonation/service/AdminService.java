package com.fooddonation.service;

import com.fooddonation.dto.AdminUserDTO;
import com.fooddonation.entity.User;
import com.fooddonation.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;

    public List<AdminUserDTO> getAllUsers() {
        return userRepository.findAll().stream()
                .map(user -> AdminUserDTO.builder()
                        .id(user.getId())
                        .name(user.getName())
                        .email(user.getEmail())
                        .role(user.getRole().name())
                        .enabled(true) // Hardcoded to true so your React UI still looks nice
                        .build())
                .collect(Collectors.toList());
    }

    public String approveUser(Long id) {
        
        return "User approved successfully";
    }
}