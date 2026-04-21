package com.example.carlog.dto;

import com.example.carlog.model.enums.InsuranceType;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class InsuranceDTO {

    private String policyNumber;

    private InsuranceType type;

    private LocalDate startDate;

    private LocalDate endDate;

    private Double cost;

    private String company;

    private String notes;

    @NotNull(message = "Машина должна быть указана")
    private Long carId;
}
