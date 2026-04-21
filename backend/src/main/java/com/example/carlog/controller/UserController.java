package com.example.carlog.controller;

import com.example.carlog.dto.UserDTO;
import com.example.carlog.model.User;
import com.example.carlog.security.user.SecurityUser;
import com.example.carlog.service.UserService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@AllArgsConstructor
public class UserController {

    private UserService service;

    @PutMapping
    public User updateUser(@Valid @RequestBody UserDTO userData, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.update(securityUser.getUser(), userData);
    }
}
