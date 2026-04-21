package com.example.carlog.controller;

import com.example.carlog.dto.AuthRequest;
import com.example.carlog.dto.AuthResponse;
import com.example.carlog.dto.RegisterRequest;
import com.example.carlog.dto.ResponseMessage;
import com.example.carlog.model.User;
import com.example.carlog.security.jwt.JwtBlacklist;
import com.example.carlog.security.jwt.JwtUtils;
import com.example.carlog.security.user.SecurityUser;
import com.example.carlog.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@AllArgsConstructor
public class AuthController {

    private UserService service;
    private AuthenticationManager authenticationManager;
    private JwtUtils jwtUtils;
    private JwtBlacklist jwtBlacklist;

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody AuthRequest request) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getUsername(),
                            request.getPassword()
                    )
            );

            SecurityUser userDetails = (SecurityUser) authentication.getPrincipal();
            String jwt = jwtUtils.generateToken(userDetails);

            return new ResponseEntity<>(new AuthResponse("Вы успешно вошли в систему", jwt), HttpStatus.OK);
        } catch (BadCredentialsException e) {
            return new ResponseEntity<>(new AuthResponse("Неверные учетные данные"), HttpStatus.UNAUTHORIZED);
        }
    }

    @PostMapping("/logout")
    public ResponseMessage logout(HttpServletRequest request) {
        String header = request.getHeader("Authorization");
        if (header != null && header.startsWith("Bearer ")) {
            String token = header.substring(7);
            jwtBlacklist.blacklist(token);
        }
        return new ResponseMessage("Вы вышли из системы");
    }

    @PostMapping("/register")
    public ResponseMessage register(@Valid @RequestBody RegisterRequest request) {
        service.registerUser(request);
        return new ResponseMessage("Регистрация успешна");
    }

    @GetMapping("/current-user")
    public User currentUser(@AuthenticationPrincipal SecurityUser securityUser) {
        return securityUser.getUser();
    }
}
