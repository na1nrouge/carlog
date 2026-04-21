package com.example.carlog.controller;

import com.example.carlog.dto.RefuelDTO;
import com.example.carlog.dto.ResponseMessage;
import com.example.carlog.model.Car;
import com.example.carlog.model.Refuel;
import com.example.carlog.security.user.SecurityUser;
import com.example.carlog.service.RefuelService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/refuels")
@AllArgsConstructor
public class RefuelController {

    private RefuelService service;

    @GetMapping("/car/{carId}")
    public List<Refuel> getCarRefuels(@PathVariable("carId") Car car, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.getRefuelsByCar(car, securityUser.getUser());
    }

    @GetMapping("/car/{carId}/period")
    public List<Refuel> getCarRefuelsByDatePeriod(
            @PathVariable("carId") Car car,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            @AuthenticationPrincipal SecurityUser securityUser) {
        return service.getRefuelsByDatePeriod(car, startDate, endDate, securityUser.getUser());
    }

    @PostMapping
    public Refuel createRefuel(@Valid @RequestBody RefuelDTO refuelData, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.create(refuelData, securityUser.getUser());
    }

    @PutMapping("/{id}")
    public Refuel updateRefuel(@PathVariable("id") Refuel refuel, @Valid @RequestBody RefuelDTO refuelData, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.update(refuel, refuelData, securityUser.getUser());
    }

    @DeleteMapping("/{id}")
    public ResponseMessage deleteRefuel(@PathVariable("id") Refuel refuel) {
        service.delete(refuel);
        return new ResponseMessage("Запись удалена");
    }
}