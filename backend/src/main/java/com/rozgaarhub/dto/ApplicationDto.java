package com.rozgaarhub.dto;

import com.rozgaarhub.entity.Application;
import lombok.*;

import java.time.LocalDateTime;

public class ApplicationDto {

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ApplicationResponse {
        private Long id;
        private Long jobId;
        private String jobTitle;
        private String company;
        private String area;
        private String status;
        private LocalDateTime appliedAt;
        private String resumeUrl;

        public static ApplicationResponse from(Application app, String resumeUrl) {
            return ApplicationResponse.builder()
                    .id(app.getId())
                    .jobId(app.getJob().getId())
                    .jobTitle(app.getJob().getTitle())
                    .company(app.getJob().getCompany())
                    .area(app.getJob().getArea().name())
                    .status(app.getStatus().name())
                    .appliedAt(app.getAppliedAt())
                    .resumeUrl(resumeUrl)
                    .build();
        }
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ApplicantResponse {
        private Long applicationId;
        private Long userId;
        private String userName;
        private String userEmail;
        private String userPhone;
        private String status;
        private LocalDateTime appliedAt;
        private String resumeUrl;

        public static ApplicantResponse from(Application app, String resumeUrl) {
            return ApplicantResponse.builder()
                    .applicationId(app.getId())
                    .userId(app.getUser().getId())
                    .userName(app.getUser().getName())
                    .userEmail(app.getUser().getEmail())
                    .userPhone(app.getUser().getPhone())
                    .status(app.getStatus().name())
                    .appliedAt(app.getAppliedAt())
                    .resumeUrl(resumeUrl)
                    .build();
        }
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class StatusUpdateRequest {
        private String status; // SHORTLISTED or REJECTED
    }
}
