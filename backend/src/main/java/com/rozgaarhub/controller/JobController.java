package com.rozgaarhub.controller;

import com.rozgaarhub.dto.JobDto;
import com.rozgaarhub.service.JobService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
@Tag(name = "Jobs", description = "Job listing and search APIs")
public class JobController {

    private final JobService jobService;

    @GetMapping
    @Operation(summary = "Get all active jobs with optional search/filter")
    public ResponseEntity<List<JobDto.JobResponse>> getJobs(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String company,
            @RequestParam(required = false) String area,
            @RequestParam(required = false) String jobType) {

        if (title != null || company != null || area != null || jobType != null) {
            return ResponseEntity.ok(jobService.searchJobs(title, company, area, jobType));
        }
        return ResponseEntity.ok(jobService.getAllActiveJobs());
    }

    @GetMapping("/featured")
    @Operation(summary = "Get featured jobs for home page")
    public ResponseEntity<List<JobDto.JobResponse>> getFeaturedJobs() {
        return ResponseEntity.ok(jobService.getFeaturedJobs());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get job details by ID")
    public ResponseEntity<JobDto.JobResponse> getJobById(@PathVariable Long id) {
        return ResponseEntity.ok(jobService.getJobById(id));
    }
}
