package com.example.fashion_store.service.impl;

import com.example.fashion_store.entity.CustomUserDetails;
import com.example.fashion_store.entity.KhachHang;
import com.example.fashion_store.repository.KhachHangRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final KhachHangRepository khachHangRepository;

    public CustomUserDetailsService(KhachHangRepository khachHangRepository) {
        this.khachHangRepository = khachHangRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        KhachHang kh = khachHangRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("Không tìm thấy khách hàng"));
        return new CustomUserDetails(kh);
    }
}
