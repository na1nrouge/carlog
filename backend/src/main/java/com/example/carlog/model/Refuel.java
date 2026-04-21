package com.example.carlog.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "refuels")
@Data
public class Refuel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private LocalDateTime date;

    @Column(nullable = false)
    private Double mileage;

    @Column(nullable = false)
    private Double liters;

    @Column(nullable = false)
    private Double pricePerLiter;

    @Column(nullable = false)
    private Double totalCost;

    private Boolean isFullTank;

    private String gasStation;

    private String notes;

    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "car_id", nullable = false)
    private Car car;
}
