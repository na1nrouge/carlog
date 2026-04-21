package com.example.carlog.converter;

import com.example.carlog.model.User;
import com.example.carlog.service.UserService;
import lombok.AllArgsConstructor;
import org.springframework.core.convert.converter.Converter;
import org.springframework.stereotype.Component;

@Component
@AllArgsConstructor
public class UserConverter implements Converter<String, User> {

    private UserService service;

    @Override
    public User convert(String source) {
        return service.findById(Long.parseLong(source));
    }
}
