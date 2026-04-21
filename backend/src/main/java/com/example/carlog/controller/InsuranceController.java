package com.example.carlog.controller;

import com.example.carlog.dto.InsuranceDTO;
import com.example.carlog.dto.ResponseMessage;
import com.example.carlog.model.Car;
import com.example.carlog.model.Insurance;
import com.example.carlog.security.user.SecurityUser;
import com.example.carlog.service.InsuranceService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/insurances")
@AllArgsConstructor
public class InsuranceController {

    private InsuranceService service;

    @GetMapping("/car/{carId}")
    public List<Insurance> getCarInsurances(@PathVariable("carId") Car car, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.getInsurancesByCar(car, securityUser.getUser());
    }

    @GetMapping("/car/{carId}/expiring")
    public List<Insurance> getExpiringInsurances(
            @PathVariable("carId") Car car,
            @RequestParam(defaultValue = "30") int days,
            @AuthenticationPrincipal SecurityUser securityUser) {
        return service.getExpiringInsurances(car, days, securityUser.getUser());
    }

    @PostMapping
    public Insurance createInsurance(@Valid @RequestBody InsuranceDTO insuranceData, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.create(insuranceData, securityUser.getUser());
    }

    @PutMapping("/{id}")
    public Insurance updateInsurance(@PathVariable("id") Insurance insurance, @Valid @RequestBody InsuranceDTO insuranceData, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.update(insurance, insuranceData, securityUser.getUser());
    }

    @DeleteMapping("/{id}")
    public ResponseMessage deleteInsurance(@PathVariable("id") Insurance insurance) {
        service.delete(insurance);
        return new ResponseMessage("Запись удалена");
    }
}