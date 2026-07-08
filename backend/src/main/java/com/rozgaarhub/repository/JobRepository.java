package com.rozgaarhub.repository;

import com.rozgaarhub.entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {

    List<Job> findByIsActiveTrueOrderByCreatedAtDesc();

    List<Job> findByIsActiveTrueAndIsFeaturedTrueOrderByCreatedAtDesc();

    @Query("""
        SELECT j FROM Job j
        WHERE j.isActive = true
        AND (:title IS NULL OR LOWER(j.title) LIKE LOWER(CONCAT('%', :title, '%')))
        AND (:company IS NULL OR LOWER(j.company) LIKE LOWER(CONCAT('%', :company, '%')))
        AND (:area IS NULL OR j.area = :area)
        AND (:jobType IS NULL OR j.jobType = :jobType)
        ORDER BY j.createdAt DESC
    """)
    List<Job> searchJobs(
        @Param("title") String title,
        @Param("company") String company,
        @Param("area") Job.Area area,
        @Param("jobType") Job.JobType jobType
    );

    long countByIsActiveTrue();
    long countByIsActiveFalse();
}
