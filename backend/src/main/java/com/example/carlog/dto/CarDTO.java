package com.example.carlog.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CarDTO {

    @NotBlank(message = "Имя машины должно быть указано")
    private String name;

    @NotBlank(message = "Госномер должен быть указан")
    private String licensePlate;

    private String brand;

    private String model;

    @Min(value = 1900, message = "Год не может быть раньше 1900")
    private Integer year;

    private Double initialMileage;

    private Double currentMileage;

    private Boolean isActive = true;
}
