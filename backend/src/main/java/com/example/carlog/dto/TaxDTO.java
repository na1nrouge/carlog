package com.example.carlog.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class TaxDTO {

    private Integer year;

    private LocalDate paymentDate;

    private Double amount;

    private String notes;

    @NotNull(message = "Машина должна быть указана")
    private Long carId;
}
