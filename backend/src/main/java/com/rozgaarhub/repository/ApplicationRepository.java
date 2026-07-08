package com.rozgaarhub.repository;

import com.rozgaarhub.entity.Application;
import com.rozgaarhub.entity.Job;
import com.rozgaarhub.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByUserOrderByAppliedAtDesc(User user);
    List<Application> findByJobOrderByAppliedAtDesc(Job job);
    boolean existsByUserAndJob(User user, Job job);
    Optional<Application> findByUserAndJob(User user, Job job);
    long count();
}
