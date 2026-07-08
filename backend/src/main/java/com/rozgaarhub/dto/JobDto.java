package com.rozgaarhub.dto;

import com.rozgaarhub.entity.Job;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class JobDto {

    @Data
    public static class CreateJobRequest {
        @NotBlank(message = "Title is required")
        private String title;

        @NotBlank(message = "Company is required")
        private String company;

        @NotBlank(message = "Description is required")
        private String description;

        @NotNull(message = "Job type is required")
        private Job.JobType jobType;

        @NotNull(message = "Area is required")
        private Job.Area area;

        private String location;
        private String salary;
        private String experience;
        private String skills;
        private LocalDate lastDate;
        private Boolean isFeatured = false;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class JobResponse {
        private Long id;
        private String title;
        private String company;
        private String description;
        private String jobType;
        private String area;
        private String location;
        private String salary;
        private String experience;
        private String skills;
        private LocalDate lastDate;
        private Boolean isActive;
        private Boolean isFeatured;
        private LocalDateTime createdAt;

        public static JobResponse from(Job job) {
            return JobResponse.builder()
                    .id(job.getId())
                    .title(job.getTitle())
                    .company(job.getCompany())
                    .description(job.getDescription())
                    .jobType(job.getJobType().name())
                    .area(job.getArea().name())
                    .location(job.getLocation())
                    .salary(job.getSalary())
                    .experience(job.getExperience())
                    .skills(job.getSkills())
                    .lastDate(job.getLastDate())
                    .isActive(job.getIsActive())
                    .isFeatured(job.getIsFeatured())
                    .createdAt(job.getCreatedAt())
                    .build();
        }
    }
}
