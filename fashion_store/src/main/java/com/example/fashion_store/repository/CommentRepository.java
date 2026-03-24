package com.example.fashion_store.repository;

import com.example.fashion_store.entity.Comment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommentRepository
        extends JpaRepository<Comment, Integer> {}
