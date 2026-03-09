package com.fooddonation.config; // Or whatever your package name is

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
        // Check if the master admin already exists so we don't create duplicates
        if (userRepository.findByEmail("master@admin.com").isEmpty()) {

            var adminUser = User.builder()
                    .name("Master Admin")
                    .email("master@admin.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ADMIN)
                    // You can add default phone/address/lat/lng here if your database requires them!
                    .phone("0000000000")
                    .address("Admin Headquarters")
                    // Notice: .enabled(true) is completely removed!
                    .build();

            userRepository.save(adminUser);
            System.out.println("Master Admin seeded successfully!");
        }
    }
}