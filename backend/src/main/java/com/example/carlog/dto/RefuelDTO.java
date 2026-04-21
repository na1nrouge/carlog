package com.example.carlog.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class RefuelDTO {

    @NotNull(message = "Дата должна быть указана")
    private LocalDateTime date;

    @NotNull(message = "Пробег должен быть указан")
    private Double mileage;

    @NotNull(message = "Количество литров должно быть указано")
    @Min(value = 1, message = "Минимальное количество литров: 1")
    private Double liters;

    @NotNull(message = "Цена за литр должна быть указана")
    @Positive(message = "Цена за литр не может быть отрицательной")
    private Double pricePerLiter;

    private Boolean isFullTank;

    private String gasStation;

    private String notes;

    @NotNull(message = "Машина должна быть указана")
    private Long carId;
}
