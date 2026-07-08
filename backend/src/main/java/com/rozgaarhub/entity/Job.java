package com.rozgaarhub.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "jobs")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String company;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private JobType jobType;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Area area;

    private String location;

    private String salary;

    private String experience;

    @Column(columnDefinition = "TEXT")
    private String skills;

    @Column(name = "last_date")
    private LocalDate lastDate;

    @Column(name = "is_active")
    @Builder.Default
    private Boolean isActive = true;

    @Column(name = "is_featured")
    @Builder.Default
    private Boolean isFeatured = false;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    public enum JobType {
        FULL_TIME, PART_TIME, INTERNSHIP, FREELANCE
    }

    public enum Area {
        ROHINI, DWARKA, SAKET, LAXMI_NAGAR, KAROL_BAGH,
        CONNAUGHT_PLACE, JANAKPURI, PITAMPURA, NEHRU_PLACE,
        NOIDA, GURUGRAM, REMOTE
    }
}
