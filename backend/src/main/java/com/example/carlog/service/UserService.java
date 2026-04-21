package com.example.carlog.service;

import com.example.carlog.dto.RegisterRequest;
import com.example.carlog.dto.UserDTO;
import com.example.carlog.model.User;
import com.example.carlog.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class UserService {

    private UserRepository repository;
    private PasswordEncoder passwordEncoder;

    public User findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Запись не найдена"));
    }

    public void registerUser(RegisterRequest request) {
        if (repository.existsByUsername(request.getUsername()))
            throw new IllegalArgumentException("Имя пользователя уже занято");

        User user = new User();
        user.setName(request.getName());
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        repository.save(user);
    }

    public User update(User user, UserDTO userDetails) {
        user.setName(userDetails.getName());

        if (userDetails.getPassword() != null && !userDetails.getPassword().isEmpty()) {
            user.setPassword(passwordEncoder.encode(userDetails.getPassword()));
        }

        return repository.save(user);
    }
}
