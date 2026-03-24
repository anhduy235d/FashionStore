package com.example.fashion_store.repository;

import com.example.fashion_store.entity.PasswordResetToken;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PasswordResetTokenRepository extends JpaRepository<PasswordResetToken, Long> {

    Optional<PasswordResetToken> findTopByEmailOrderByExpiredAtDesc(String email);

    Optional<PasswordResetToken> findByEmailAndOtp(String email, String otp);

    void deleteByEmail(String email);
}
