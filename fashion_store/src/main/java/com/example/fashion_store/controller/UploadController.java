package com.example.fashion_store.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/uploads")
public class UploadController {

    // Lưu vào thư mục uploads/returns (nằm cùng level khi chạy project)
    private final Path root = Paths.get("uploads");
    private final Path returnsDir = root.resolve("returns");

    @PostMapping("/return-evidence")
    public ResponseEntity<?> uploadReturnEvidence(@RequestParam("file") MultipartFile file) throws IOException {

        if (file == null || file.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "File rỗng"));
        }

        String original = file.getOriginalFilename();
        String ext = StringUtils.getFilenameExtension(original);
        ext = (ext == null ? "" : ext.toLowerCase());

        // chỉ cho ảnh phổ biến
        if (!ext.matches("jpg|jpeg|png|webp")) {
            return ResponseEntity.badRequest().body(Map.of("message", "Chỉ hỗ trợ jpg/jpeg/png/webp"));
        }

        Files.createDirectories(returnsDir);

        String filename = UUID.randomUUID() + (ext.isBlank() ? "" : "." + ext);
        Path target = returnsDir.resolve(filename);

        Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);

        // URL FE dùng để hiển thị (được serve bởi StaticResourceConfig)
        String url = "/uploads/returns/" + filename;

        return ResponseEntity.ok(Map.of(
                "fileName", filename,
                "url", url
        ));
    }
}
