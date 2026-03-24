package com.example.fashion_store.service.impl;

import com.example.fashion_store.config.JwtService;
import com.example.fashion_store.dto.auth.*;
import com.example.fashion_store.entity.KhachHang;
import com.example.fashion_store.entity.PasswordResetToken;
import com.example.fashion_store.repository.KhachHangRepository;
import com.example.fashion_store.repository.PasswordResetTokenRepository;
import com.example.fashion_store.service.AuthService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.security.core.userdetails.UserDetails;
import com.example.fashion_store.entity.CustomUserDetails;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Random;

@Service
public class AuthServiceImpl implements AuthService {

    private final KhachHangRepository khachHangRepository;
    private final PasswordEncoder passwordEncoder;
    private final PasswordResetTokenRepository passwordResetTokenRepository;
    private final JwtService jwtService;

    public AuthServiceImpl(
            KhachHangRepository khachHangRepository,
            PasswordEncoder passwordEncoder,
            PasswordResetTokenRepository passwordResetTokenRepository,
            JwtService jwtService
    ) {
        this.khachHangRepository = khachHangRepository;
        this.passwordEncoder = passwordEncoder;
        this.passwordResetTokenRepository = passwordResetTokenRepository;
        this.jwtService = jwtService;
    }

    @Override
    public AuthResponse register(RegisterRequest request) {
        if (khachHangRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email đã tồn tại");
        }

        KhachHang kh = new KhachHang();
        kh.setEmail(request.getEmail());
        kh.setHoTen(request.getFullName());
        kh.setMatKhau(passwordEncoder.encode(request.getPassword()));
        kh.setNgayTao(LocalDateTime.now());
        kh.setNgayCapNhat(LocalDateTime.now());
        kh.setQuyen("USER");
        kh.setSoDienThoai(request.getPhone() == null ? 0 : request.getPhone());
        kh.setDuong(request.getDuong());
        kh.setHuyen(request.getHuyen());
        kh.setTinh(request.getTinh());
        kh.setXa(request.getXa());

        kh = khachHangRepository.save(kh);

        UserDetails userDetails = new CustomUserDetails(kh);
        String token = jwtService.generateToken(userDetails);

        AuthResponse res = new AuthResponse();
        res.setAccessToken(token);
        res.setEmail(kh.getEmail());
        res.setFullName(kh.getHoTen());
        res.setRole(kh.getQuyen());
        return res;
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        KhachHang kh = khachHangRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Sai email hoặc mật khẩu"));

        if (!passwordEncoder.matches(request.getPassword(), kh.getMatKhau())) {
            throw new RuntimeException("Sai email hoặc mật khẩu");
        }

        UserDetails userDetails = new CustomUserDetails(kh);
        String token = jwtService.generateToken(userDetails);

        AuthResponse res = new AuthResponse();
        res.setAccessToken(token);
        res.setEmail(kh.getEmail());
        res.setFullName(kh.getHoTen());
        res.setRole(kh.getQuyen());
        return res;
    }
    @Override
    @Transactional
    public void sendForgotPasswordOtp(ForgotPasswordRequest request) {
        KhachHang kh = khachHangRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Email không tồn tại"));

        // Xóa OTP cũ (nếu có)
        passwordResetTokenRepository.deleteByEmail(kh.getEmail());
        // Tạo OTP 6 số
        String otp = String.format("%06d", new Random().nextInt(999999));



        PasswordResetToken token = new PasswordResetToken();
        token.setEmail(kh.getEmail());
        token.setOtp(otp);
        token.setExpiredAt(LocalDateTime.now().plusMinutes(10)); // OTP 10 phút
        passwordResetTokenRepository.save(token);

        // TODO: Gửi email chứa OTP (tạm thời chỉ log hoặc return trong response nếu test Postman)
        System.out.println("OTP reset mật khẩu cho " + kh.getEmail() + " = " + otp);
    }

    @Override
    public void verifyOtp(VerifyOtpRequest request) {
        PasswordResetToken token = passwordResetTokenRepository
                .findByEmailAndOtp(request.getEmail(), request.getOtp())
                .orElseThrow(() -> new RuntimeException("OTP không đúng"));

        if (token.getExpiredAt().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("OTP đã hết hạn");
        }
        // Nếu không exception => OK
    }

    @Override
    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        PasswordResetToken token = passwordResetTokenRepository
                .findByEmailAndOtp(request.getEmail(), request.getOtp())
                .orElseThrow(() -> new RuntimeException("OTP không đúng"));

        if (token.getExpiredAt().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("OTP đã hết hạn");
        }

        KhachHang kh = khachHangRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy khách hàng"));

        kh.setMatKhau(passwordEncoder.encode(request.getNewPassword()));
        kh.setNgayCapNhat(LocalDateTime.now());
        khachHangRepository.save(kh);

        // Xóa OTP
        passwordResetTokenRepository.deleteByEmail(request.getEmail());
    }
}
