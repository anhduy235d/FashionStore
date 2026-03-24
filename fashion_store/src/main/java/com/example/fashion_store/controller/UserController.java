package com.example.fashion_store.controller;


import com.example.fashion_store.dto.auth.ChangePasswordRequest;
import com.example.fashion_store.dto.auth.UpdateProfileRequest;
import com.example.fashion_store.dto.auth.UserProfileResponse;
import com.example.fashion_store.service.UserService;
import org.apache.coyote.Response;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }
    @GetMapping("/me")
    public ResponseEntity<UserProfileResponse> getMe() {
        return ResponseEntity.ok(userService.getCurrentUserProfile());
    }
    @PutMapping("/me")
    public ResponseEntity<UserProfileResponse> updateMe(@RequestBody UpdateProfileRequest request) {
        return ResponseEntity.ok(userService.updateCurrentUserProfile(request));
    }

    @PutMapping("/change-password")
    public ResponseEntity<String> changePassword(@RequestBody ChangePasswordRequest request) {
        userService.changePassword(request);
        return ResponseEntity.ok("Đổi mật khẩu thành công");
    }

}
