package com.example.carlog.dto;

import com.example.carlog.model.enums.MaintenanceType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.time.LocalDate;

@Data
public class MaintenanceDTO {

    @NotNull(message = "Дата должна быть указана")
    private LocalDate date;

    @NotNull(message = "Пробег должен быть указан")
    private Double mileage;

    @NotNull(message = "Тип должен быть указан")
    private MaintenanceType type;

    @NotBlank(message = "Описание должно быть указано")
    private String description;

    @NotNull(message = "Цена должна быть указана")
    @Positive(message = "Цена не может быть отрицательной")
    private Double cost;

    private String serviceCenter;

    private String notes;

    @NotNull(message = "Машина должна быть указана")
    private Long carId;
}
