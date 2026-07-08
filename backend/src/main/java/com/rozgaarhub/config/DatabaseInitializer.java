package com.rozgaarhub.config;

import com.rozgaarhub.entity.User;
import com.rozgaarhub.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DatabaseInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        String adminEmail = "admin@rozgaarhub.com";
        String adminPassword = "admin123";

        userRepository.findByEmail(adminEmail).ifPresentOrElse(
            user -> {
                user.setRole(User.Role.ADMIN);
                user.setPassword(passwordEncoder.encode(adminPassword));
                user.setIsActive(true);
                userRepository.save(user);
                System.out.println("Default admin user password and role verified/updated.");
            },
            () -> {
                User admin = User.builder()
                        .name("Admin")
                        .email(adminEmail)
                        .password(passwordEncoder.encode(adminPassword))
                        .phone("9999999999")
                        .role(User.Role.ADMIN)
                        .isActive(true)
                        .build();
                userRepository.save(admin);
                System.out.println("Default admin user created successfully.");
            }
        );
    }
}
