package com.example.carlog.controller;

import com.example.carlog.dto.MaintenanceDTO;
import com.example.carlog.dto.ResponseMessage;
import com.example.carlog.model.Car;
import com.example.carlog.model.Maintenance;
import com.example.carlog.security.user.SecurityUser;
import com.example.carlog.service.MaintenanceService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/maintenances")
@AllArgsConstructor
public class MaintenanceController {

    private MaintenanceService service;

    @GetMapping("/car/{carId}")
    public List<Maintenance> getCarMaintenances(@PathVariable("carId") Car car, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.getMaintenancesByCar(car, securityUser.getUser());
    }

    @GetMapping("/car/{carId}/period")
    public List<Maintenance> getCarMaintenancesByDatePeriod(
            @PathVariable("carId") Car car,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            @AuthenticationPrincipal SecurityUser securityUser) {
        return service.getMaintenancesByDatePeriod(car, startDate, endDate, securityUser.getUser());
    }

    @GetMapping("/car/{carId}/type/{type}")
    public List<Maintenance> getMaintenancesByType(
            @PathVariable("carId") Car car,
            @PathVariable("type") String type,
            @AuthenticationPrincipal SecurityUser securityUser) {
        return service.getMaintenancesByType(car, type, securityUser.getUser());
    }

    @PostMapping
    public Maintenance createMaintenance(@Valid @RequestBody MaintenanceDTO maintenanceData, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.create(maintenanceData, securityUser.getUser());
    }

    @PutMapping("/{id}")
    public Maintenance updateMaintenance(@PathVariable("id") Maintenance maintenance, @Valid @RequestBody MaintenanceDTO maintenanceData, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.update(maintenance, maintenanceData, securityUser.getUser());
    }

    @DeleteMapping("/{id}")
    public ResponseMessage deleteMaintenance(@PathVariable("id") Maintenance maintenance) {
        service.delete(maintenance);
        return new ResponseMessage("Запись удалена");
    }
}