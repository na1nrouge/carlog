package com.example.carlog.controller;

import com.example.carlog.dto.ResponseMessage;
import com.example.carlog.dto.TaxDTO;
import com.example.carlog.model.Car;
import com.example.carlog.model.Tax;
import com.example.carlog.security.user.SecurityUser;
import com.example.carlog.service.TaxService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/taxes")
@AllArgsConstructor
public class TaxController {

    private TaxService service;

    @GetMapping("/car/{carId}")
    public List<Tax> getCarTaxes(@PathVariable("carId") Car car, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.getTaxesByCar(car, securityUser.getUser());
    }

    @GetMapping("/car/{carId}/year/{year}")
    public Tax getTaxByCarAndYear(
            @PathVariable("carId") Car car,
            @PathVariable("year") Integer year,
            @AuthenticationPrincipal SecurityUser securityUser) {
        return service.getTaxByCarAndYear(car, year, securityUser.getUser());
    }

    @GetMapping("/car/{carId}/period")
    public List<Tax> getTaxesByPaymentPeriod(
            @PathVariable("carId") Car car,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            @AuthenticationPrincipal SecurityUser securityUser) {
        return service.getTaxesByPaymentPeriod(car, startDate, endDate, securityUser.getUser());
    }

    @PostMapping
    public Tax createTax(@Valid @RequestBody TaxDTO taxData, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.create(taxData, securityUser.getUser());
    }

    @PutMapping("/{id}")
    public Tax updateTax(@PathVariable("id") Tax tax, @Valid @RequestBody TaxDTO taxData, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.update(tax, taxData, securityUser.getUser());
    }

    @DeleteMapping("/{id}")
    public ResponseMessage deleteTax(@PathVariable("id") Tax tax) {
        service.delete(tax);
        return new ResponseMessage("Запись удалена");
    }
}
