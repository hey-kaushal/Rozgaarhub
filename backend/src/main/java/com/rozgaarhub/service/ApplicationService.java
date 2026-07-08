package com.rozgaarhub.service;

import com.rozgaarhub.dto.ApplicationDto;
import com.rozgaarhub.entity.Application;
import com.rozgaarhub.entity.Job;
import com.rozgaarhub.entity.Resume;
import com.rozgaarhub.entity.User;
import com.rozgaarhub.exception.BadRequestException;
import com.rozgaarhub.exception.ResourceNotFoundException;
import com.rozgaarhub.repository.ApplicationRepository;
import com.rozgaarhub.repository.JobRepository;
import com.rozgaarhub.repository.ResumeRepository;
import com.rozgaarhub.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final ResumeRepository resumeRepository;
    private final S3Service s3Service;

    public ApplicationDto.ApplicationResponse applyForJob(Long jobId, MultipartFile resumeFile, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + jobId));

        if (!job.getIsActive()) {
            throw new BadRequestException("This job is no longer accepting applications");
        }

        if (applicationRepository.existsByUserAndJob(user, job)) {
            throw new BadRequestException("You have already applied for this job");
        }

        // Upload resume to S3
        String resumeUrl = s3Service.uploadResume(resumeFile, user.getId());

        // Save or update resume record
        Resume resume = resumeRepository.findByUser(user)
                .orElse(Resume.builder().user(user).build());

        // Delete old file from S3 if updating
        if (resume.getFileUrl() != null) {
            s3Service.deleteFile(resume.getFileUrl());
        }

        resume.setFileUrl(resumeUrl);
        resume.setFileName(resumeFile.getOriginalFilename());
        resume.setFileSize(resumeFile.getSize());
        resumeRepository.save(resume);

        // Create application
        Application application = Application.builder()
                .user(user)
                .job(job)
                .status(Application.Status.APPLIED)
                .build();

        applicationRepository.save(application);

        return ApplicationDto.ApplicationResponse.from(application, resumeUrl);
    }

    public List<ApplicationDto.ApplicationResponse> getUserApplications(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        String resumeUrl = resumeRepository.findByUser(user)
                .map(Resume::getFileUrl).orElse(null);

        return applicationRepository.findByUserOrderByAppliedAtDesc(user)
                .stream()
                .map(app -> ApplicationDto.ApplicationResponse.from(app, resumeUrl))
                .collect(Collectors.toList());
    }

    public List<ApplicationDto.ApplicantResponse> getApplicantsForJob(Long jobId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found"));

        return applicationRepository.findByJobOrderByAppliedAtDesc(job)
                .stream()
                .map(app -> {
                    String resumeUrl = resumeRepository.findByUser(app.getUser())
                            .map(Resume::getFileUrl).orElse(null);
                    return ApplicationDto.ApplicantResponse.from(app, resumeUrl);
                })
                .collect(Collectors.toList());
    }

    public ApplicationDto.ApplicantResponse updateApplicationStatus(Long applicationId, String status) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found"));

        try {
            application.setStatus(Application.Status.valueOf(status.toUpperCase()));
            application.setUpdatedAt(LocalDateTime.now());
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Invalid status. Use: SHORTLISTED or REJECTED");
        }

        applicationRepository.save(application);

        String resumeUrl = resumeRepository.findByUser(application.getUser())
                .map(Resume::getFileUrl).orElse(null);

        return ApplicationDto.ApplicantResponse.from(application, resumeUrl);
    }
}
