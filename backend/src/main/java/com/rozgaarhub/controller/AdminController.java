package com.rozgaarhub.controller;

import com.rozgaarhub.dto.ApplicationDto;
import com.rozgaarhub.dto.JobDto;
import com.rozgaarhub.repository.ApplicationRepository;
import com.rozgaarhub.repository.JobRepository;
import com.rozgaarhub.repository.UserRepository;
import com.rozgaarhub.service.ApplicationService;
import com.rozgaarhub.service.JobService;
import com.rozgaarhub.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin", description = "Admin-only management APIs")
@SecurityRequirement(name = "bearerAuth")
public class AdminController {

    private final JobService jobService;
    private final ApplicationService applicationService;
    private final UserService userService;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;

    // ── Dashboard Stats ────────────────────────────────────
    @GetMapping("/stats")
    @Operation(summary = "Get dashboard statistics")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(Map.of(
                "totalJobs", jobRepository.count(),
                "activeJobs", jobRepository.countByIsActiveTrue(),
                "inactiveJobs", jobRepository.countByIsActiveFalse(),
                "totalApplications", applicationRepository.count(),
                "totalUsers", userRepository.count()
        ));
    }

    // ── Job Management ─────────────────────────────────────
    @GetMapping("/jobs")
    @Operation(summary = "Get all jobs (including inactive)")
    public ResponseEntity<List<JobDto.JobResponse>> getAllJobs() {
        return ResponseEntity.ok(jobService.getAllJobsForAdmin());
    }

    @PostMapping("/jobs")
    @Operation(summary = "Create a new job")
    public ResponseEntity<JobDto.JobResponse> createJob(
            @Valid @RequestBody JobDto.CreateJobRequest request) {
        return ResponseEntity.ok(jobService.createJob(request));
    }

    @PutMapping("/jobs/{id}")
    @Operation(summary = "Update a job")
    public ResponseEntity<JobDto.JobResponse> updateJob(
            @PathVariable Long id,
            @Valid @RequestBody JobDto.CreateJobRequest request) {
        return ResponseEntity.ok(jobService.updateJob(id, request));
    }

    @DeleteMapping("/jobs/{id}")
    @Operation(summary = "Delete a job")
    public ResponseEntity<Map<String, String>> deleteJob(@PathVariable Long id) {
        jobService.deleteJob(id);
        return ResponseEntity.ok(Map.of("message", "Job deleted successfully"));
    }

    @PatchMapping("/jobs/{id}/toggle")
    @Operation(summary = "Toggle job active/inactive status")
    public ResponseEntity<JobDto.JobResponse> toggleJob(@PathVariable Long id) {
        return ResponseEntity.ok(jobService.toggleJobStatus(id));
    }

    // ── Application Management ─────────────────────────────
    @GetMapping("/jobs/{jobId}/applications")
    @Operation(summary = "Get all applicants for a specific job")
    public ResponseEntity<List<ApplicationDto.ApplicantResponse>> getApplicants(
            @PathVariable Long jobId) {
        return ResponseEntity.ok(applicationService.getApplicantsForJob(jobId));
    }

    @PatchMapping("/applications/{id}/status")
    @Operation(summary = "Update application status (SHORTLISTED / REJECTED)")
    public ResponseEntity<ApplicationDto.ApplicantResponse> updateStatus(
            @PathVariable Long id,
            @RequestBody ApplicationDto.StatusUpdateRequest request) {
        return ResponseEntity.ok(
                applicationService.updateApplicationStatus(id, request.getStatus()));
    }

    // ── User Management ────────────────────────────────────
    @GetMapping("/users")
    @Operation(summary = "Get all registered users")
    public ResponseEntity<List<Map<String, Object>>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @DeleteMapping("/users/{id}")
    @Operation(summary = "Delete a user account")
    public ResponseEntity<Map<String, String>> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.ok(Map.of("message", "User deleted successfully"));
    }
}
