package com.example.fashion_store.service.impl;

import com.example.fashion_store.dto.auth.ChangePasswordRequest;
import com.example.fashion_store.dto.auth.UpdateProfileRequest;
import com.example.fashion_store.dto.auth.UserProfileResponse;
import com.example.fashion_store.entity.CustomUserDetails;
import com.example.fashion_store.entity.KhachHang;
import com.example.fashion_store.repository.KhachHangRepository;
import com.example.fashion_store.service.UserService;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class UserServiceImpl implements UserService {

    private final KhachHangRepository khachHangRepository;
    private final PasswordEncoder passwordEncoder;

    public UserServiceImpl(KhachHangRepository khachHangRepository,
                           PasswordEncoder passwordEncoder) {
        this.khachHangRepository = khachHangRepository;
        this.passwordEncoder = passwordEncoder;
    }

    private KhachHang getCurrentKhachHang() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !(auth.getPrincipal() instanceof CustomUserDetails)) {
            throw new RuntimeException("Người dùng chưa đăng nhập");
        }
        CustomUserDetails userDetails = (CustomUserDetails) auth.getPrincipal();
        return userDetails.getKhachHang();
    }

    private UserProfileResponse toProfileResponse(KhachHang kh) {
        UserProfileResponse res = new UserProfileResponse();
        res.setId(kh.getId());
        res.setEmail(kh.getEmail());
        res.setFullName(kh.getHoTen());
        res.setPhone(kh.getSoDienThoai());
        res.setDuong(kh.getDuong());
        res.setXa(kh.getXa());
        res.setHuyen(kh.getHuyen());
        res.setTinh(kh.getTinh());
        res.setRole(kh.getQuyen());
        return res;
    }

    @Override
    public UserProfileResponse getCurrentUserProfile() {
        KhachHang kh = getCurrentKhachHang();
        return toProfileResponse(kh);
    }

    @Override
    public UserProfileResponse updateCurrentUserProfile(UpdateProfileRequest request) {
        KhachHang kh = getCurrentKhachHang();
        kh.setHoTen(request.getFullName());
        kh.setSoDienThoai(request.getPhone());
        kh.setDuong(request.getDuong());
        kh.setXa(request.getXa());
        kh.setHuyen(request.getHuyen());
        kh.setTinh(request.getTinh());
        kh.setNgayCapNhat(LocalDateTime.now());
        kh = khachHangRepository.save(kh);
        return toProfileResponse(kh);
    }

    @Override
    public void changePassword(ChangePasswordRequest request) {
        KhachHang kh = getCurrentKhachHang();

        if (!passwordEncoder.matches(request.getOldPassword(), kh.getMatKhau())) {
            throw new RuntimeException("Mật khẩu cũ không đúng");
        }
        kh.setMatKhau(passwordEncoder.encode(request.getNewPassword()));
        kh.setNgayCapNhat(LocalDateTime.now());
        khachHangRepository.save(kh);
    }
}
