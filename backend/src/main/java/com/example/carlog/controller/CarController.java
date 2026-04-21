package com.example.carlog.controller;

import com.example.carlog.dto.CarDTO;
import com.example.carlog.dto.ResponseMessage;
import com.example.carlog.model.Car;
import com.example.carlog.security.user.SecurityUser;
import com.example.carlog.service.CarService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cars")
@AllArgsConstructor
public class CarController {

    private CarService service;

    @GetMapping
    public List<Car> getUserCars(@AuthenticationPrincipal SecurityUser securityUser) {
        return service.getUserCars(securityUser.getUser());
    }

    @GetMapping("/{id}")
    public Car getUserCar(@PathVariable("id") Car car, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.getUserCar(car, securityUser.getUser());
    }

    @PostMapping
    public Car createCar(@Valid @RequestBody CarDTO carData, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.create(carData, securityUser.getUser());
    }

    @PutMapping("/{id}")
    public Car updateCar(@PathVariable("id") Car car, @Valid @RequestBody CarDTO carData, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.update(car, carData, securityUser.getUser());
    }

    @PatchMapping("/{id}/mileage")
    public Car updateMileage(@PathVariable("id") Car car, @RequestParam Double mileage, @AuthenticationPrincipal SecurityUser securityUser) {
        return service.updateMileage(car, mileage, securityUser.getUser());
    }

    @DeleteMapping("/{id}")
    public ResponseMessage deleteCar(@PathVariable("id") Car car, @AuthenticationPrincipal SecurityUser securityUser) {
        service.delete(car, securityUser.getUser());
        return new ResponseMessage("Машина удалена");
    }
}