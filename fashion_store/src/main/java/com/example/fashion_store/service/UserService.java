package com.example.fashion_store.service;

import com.example.fashion_store.dto.auth.ChangePasswordRequest;
import com.example.fashion_store.dto.auth.UpdateProfileRequest;
import com.example.fashion_store.dto.auth.UserProfileResponse;

public interface UserService {
    UserProfileResponse getCurrentUserProfile();
    UserProfileResponse updateCurrentUserProfile(UpdateProfileRequest request);
    void changePassword(ChangePasswordRequest request);
}
