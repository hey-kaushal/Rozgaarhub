package com.rozgaarhub.service;

import com.rozgaarhub.entity.Resume;
import com.rozgaarhub.entity.User;
import com.rozgaarhub.exception.BadRequestException;
import com.rozgaarhub.exception.ResourceNotFoundException;
import com.rozgaarhub.repository.ResumeRepository;
import com.rozgaarhub.repository.UserRepository;
import lombok.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final ResumeRepository resumeRepository;
    private final PasswordEncoder passwordEncoder;
    private final S3Service s3Service;

    public Map<String, Object> getProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        String resumeUrl = resumeRepository.findByUser(user)
                .map(Resume::getFileUrl).orElse(null);

        return Map.of(
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "phone", user.getPhone() != null ? user.getPhone() : "",
                "role", user.getRole().name(),
                "resumeUrl", resumeUrl != null ? resumeUrl : "",
                "createdAt", user.getCreatedAt()
        );
    }

    public void changePassword(String email, String currentPassword, String newPassword) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            throw new BadRequestException("Current password is incorrect");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    public String updateResume(String email, MultipartFile file) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Resume resume = resumeRepository.findByUser(user)
                .orElse(Resume.builder().user(user).build());

        if (resume.getFileUrl() != null) {
            s3Service.deleteFile(resume.getFileUrl());
        }

        String newUrl = s3Service.uploadResume(file, user.getId());
        resume.setFileUrl(newUrl);
        resume.setFileName(file.getOriginalFilename());
        resume.setFileSize(file.getSize());
        resumeRepository.save(resume);

        return newUrl;
    }

    // Admin
    public List<Map<String, Object>> getAllUsers() {
        return userRepository.findAll().stream()
                .map(u -> Map.<String, Object>of(
                        "id", u.getId(),
                        "name", u.getName(),
                        "email", u.getEmail(),
                        "phone", u.getPhone() != null ? u.getPhone() : "",
                        "role", u.getRole().name(),
                        "isActive", u.getIsActive(),
                        "createdAt", u.getCreatedAt()
                ))
                .collect(Collectors.toList());
    }

    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("User not found with id: " + id);
        }
        userRepository.deleteById(id);
    }
}
