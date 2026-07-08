package com.rozgaarhub.controller;

import com.rozgaarhub.dto.ApplicationDto;
import com.rozgaarhub.service.ApplicationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@Tag(name = "Applications", description = "Job application APIs")
@SecurityRequirement(name = "bearerAuth")
public class ApplicationController {

    private final ApplicationService applicationService;

    @PostMapping("/apply/{jobId}")
    @Operation(summary = "Apply for a job with resume upload")
    public ResponseEntity<ApplicationDto.ApplicationResponse> applyForJob(
            @PathVariable Long jobId,
            @RequestParam("resume") MultipartFile resume,
            @AuthenticationPrincipal UserDetails userDetails) {

        return ResponseEntity.ok(
                applicationService.applyForJob(jobId, resume, userDetails.getUsername()));
    }

    @GetMapping("/user/applications")
    @Operation(summary = "Get all applications by logged-in user")
    public ResponseEntity<List<ApplicationDto.ApplicationResponse>> getMyApplications(
            @AuthenticationPrincipal UserDetails userDetails) {

        return ResponseEntity.ok(
                applicationService.getUserApplications(userDetails.getUsername()));
    }
}
