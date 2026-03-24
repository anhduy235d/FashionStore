package com.example.fashion_store.entity;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

public class CustomUserDetails implements UserDetails {

    private final KhachHang kh;

    public CustomUserDetails(KhachHang kh) {
        this.kh = kh;
    }

    public KhachHang getKhachHang() {
        return kh;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        String role = (kh.getQuyen() == null ? "USER" : kh.getQuyen()).toUpperCase();
        return List.of(new SimpleGrantedAuthority("ROLE_" + role));
    }

    @Override
    public String getPassword() {
        return kh.getMatKhau();
    }

    @Override
    public String getUsername() {
        return kh.getEmail();
    }

    @Override public boolean isAccountNonExpired() { return true; }
    @Override public boolean isAccountNonLocked() { return true; }
    @Override public boolean isCredentialsNonExpired() { return true; }
    @Override public boolean isEnabled() { return true; }
}
