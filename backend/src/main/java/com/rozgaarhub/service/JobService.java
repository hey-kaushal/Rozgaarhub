package com.rozgaarhub.service;

import com.rozgaarhub.dto.JobDto;
import com.rozgaarhub.entity.Job;
import com.rozgaarhub.exception.ResourceNotFoundException;
import com.rozgaarhub.repository.JobRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class JobService {

    private final JobRepository jobRepository;

    public List<JobDto.JobResponse> getAllActiveJobs() {
        return jobRepository.findByIsActiveTrueOrderByCreatedAtDesc()
                .stream().map(JobDto.JobResponse::from).collect(Collectors.toList());
    }

    public List<JobDto.JobResponse> getFeaturedJobs() {
        return jobRepository.findByIsActiveTrueAndIsFeaturedTrueOrderByCreatedAtDesc()
                .stream().map(JobDto.JobResponse::from).collect(Collectors.toList());
    }

    public JobDto.JobResponse getJobById(Long id) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + id));
        return JobDto.JobResponse.from(job);
    }

    public List<JobDto.JobResponse> searchJobs(String title, String company, String area, String jobType) {
        Job.Area areaEnum = null;
        Job.JobType typeEnum = null;

        if (area != null && !area.isBlank()) {
            try { areaEnum = Job.Area.valueOf(area.toUpperCase()); } catch (Exception ignored) {}
        }
        if (jobType != null && !jobType.isBlank()) {
            try { typeEnum = Job.JobType.valueOf(jobType.toUpperCase()); } catch (Exception ignored) {}
        }

        return jobRepository.searchJobs(
                (title != null && title.isBlank()) ? null : title,
                (company != null && company.isBlank()) ? null : company,
                areaEnum, typeEnum
        ).stream().map(JobDto.JobResponse::from).collect(Collectors.toList());
    }

    // Admin operations
    public JobDto.JobResponse createJob(JobDto.CreateJobRequest request) {
        Job job = Job.builder()
                .title(request.getTitle())
                .company(request.getCompany())
                .description(request.getDescription())
                .jobType(request.getJobType())
                .area(request.getArea())
                .location(request.getLocation())
                .salary(request.getSalary())
                .experience(request.getExperience())
                .skills(request.getSkills())
                .lastDate(request.getLastDate())
                .isFeatured(request.getIsFeatured() != null ? request.getIsFeatured() : false)
                .isActive(true)
                .build();
        return JobDto.JobResponse.from(jobRepository.save(job));
    }

    public JobDto.JobResponse updateJob(Long id, JobDto.CreateJobRequest request) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + id));

        job.setTitle(request.getTitle());
        job.setCompany(request.getCompany());
        job.setDescription(request.getDescription());
        job.setJobType(request.getJobType());
        job.setArea(request.getArea());
        job.setLocation(request.getLocation());
        job.setSalary(request.getSalary());
        job.setExperience(request.getExperience());
        job.setSkills(request.getSkills());
        job.setLastDate(request.getLastDate());
        if (request.getIsFeatured() != null) job.setIsFeatured(request.getIsFeatured());

        return JobDto.JobResponse.from(jobRepository.save(job));
    }

    public void deleteJob(Long id) {
        if (!jobRepository.existsById(id)) {
            throw new ResourceNotFoundException("Job not found with id: " + id);
        }
        jobRepository.deleteById(id);
    }

    public JobDto.JobResponse toggleJobStatus(Long id) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + id));
        job.setIsActive(!job.getIsActive());
        return JobDto.JobResponse.from(jobRepository.save(job));
    }

    public List<JobDto.JobResponse> getAllJobsForAdmin() {
        return jobRepository.findAll().stream()
                .map(JobDto.JobResponse::from).collect(Collectors.toList());
    }
}
