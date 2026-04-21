package com.example.carlog.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class UserDTO {

    @NotBlank(message = "Имя должно быть указано")
    private String name;

    private String password;
}
