package com.fooddonation.config;

import com.fooddonation.entity.User;
import com.fooddonation.entity.enums.Role;
import com.fooddonation.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AdminSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Check if our master admin already exists
        if (userRepository.findByEmail("master@admin.com").isEmpty()) {

            User admin = User.builder()
                    .name("Master Admin")
                    .email("master@admin.com")
                    .password(passwordEncoder.encode("admin123")) // Spring encrypts it perfectly!
                    .role(Role.ADMIN)
                    .phone("0000000000")
                    .address("Admin HQ")
                    .enabled(true) // Guaranteed to be active
                    .build();

            userRepository.save(admin);
            System.out.println("✅ MASTER ADMIN SUCCESSFULLY CREATED!");
        } else {
            System.out.println("✅ MASTER ADMIN ALREADY EXISTS.");
        }
    }
}
