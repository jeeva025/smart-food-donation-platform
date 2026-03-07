package com.fooddonation.service;

import com.fooddonation.dto.AdminUserDTO; // Import the new DTO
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

    // Update this method to return the DTO
    public List<AdminUserDTO> getAllUsers() {
        return userRepository.findAll().stream()
                .map(user -> AdminUserDTO.builder()
                        .id(user.getId())
                        .name(user.getName())
                        .email(user.getEmail())
                        .role(user.getRole().name())
                        .enabled(user.isEnabled()) // Use isEnabled()
                        .build())
                .collect(Collectors.toList());
    }

    public String approveUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setEnabled(true);
        userRepository.save(user);
        return "User approved successfully";
    }
}