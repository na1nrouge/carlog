package com.example.carlog.service;

import com.example.carlog.dto.CarDTO;
import com.example.carlog.model.Car;
import com.example.carlog.model.User;
import com.example.carlog.repository.CarRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class CarService {

    private CarRepository repository;

    public Car findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Запись не найдена"));
    }

    public List<Car> getUserCars(User user) {
        return repository.findAllByUser(user);
    }

    public Car getUserCar(Car car, User user) {
        checkAccess(car, user);
        calculateCarStatistics(car);
        return car;
    }

    public Car create(CarDTO carDetails, User user) {
        Car car = new Car();

        car.setName(carDetails.getName());
        car.setLicensePlate(carDetails.getLicensePlate());
        car.setBrand(carDetails.getBrand());
        car.setModel(carDetails.getModel());
        car.setYear(carDetails.getYear());
        car.setInitialMileage(carDetails.getInitialMileage());
        car.setCurrentMileage(carDetails.getCurrentMileage());
        car.setIsActive(true);
        car.setUser(user);

        if (carDetails.getInitialMileage() == null) {
            car.setInitialMileage(0.0);
        }

        if (carDetails.getCurrentMileage() == null) {
            car.setCurrentMileage(car.getInitialMileage());
        }

        Car savedCar = repository.save(car);
        calculateCarStatistics(savedCar);
        return savedCar;
    }

    public Car update(Car car, CarDTO carDetails, User user) {
        checkAccess(car, user);

        car.setName(carDetails.getName());
        car.setLicensePlate(carDetails.getLicensePlate());
        car.setBrand(carDetails.getBrand());
        car.setModel(carDetails.getModel());
        car.setYear(carDetails.getYear());
        car.setInitialMileage(carDetails.getInitialMileage());
        car.setIsActive(carDetails.getIsActive());

        if (carDetails.getInitialMileage() == null) {
            car.setInitialMileage(0.0);
        }

        Car updatedCar = repository.save(car);
        calculateCarStatistics(updatedCar);
        return updatedCar;
    }

    public Car updateMileage(Car car, Double newMileage, User user) {
        checkAccess(car, user);
        car.setCurrentMileage(newMileage);
        Car updatedCar = repository.save(car);
        calculateCarStatistics(updatedCar);
        return updatedCar;
    }

    public void delete(Car car, User user) {
        checkAccess(car, user);
        repository.delete(car);
    }

    public void checkAccess(Car car, User user) {
        if (!user.getId().equals(car.getUser().getId()))
            throw new IllegalStateException("Эта машина не принадлежит вам");
    }

    private void calculateCarStatistics(Car car) {
        Double totalRefuel = repository.getTotalRefuelCostByCarId(car.getId());
        Double totalMaintenance = repository.getTotalMaintenanceCostByCarId(car.getId());
        Double totalInsurance = repository.getTotalInsuranceCostByCarId(car.getId());
        Double totalTax = repository.getTotalTaxCostByCarId(car.getId());

        car.setTotalRefuelCost(totalRefuel != null ? totalRefuel : 0.0);
        car.setTotalMaintenanceCost(totalMaintenance != null ? totalMaintenance : 0.0);
        car.setTotalInsuranceCost(totalInsurance != null ? totalInsurance : 0.0);
        car.setTotalTaxCost(totalTax != null ? totalTax : 0.0);

        double total = car.getTotalRefuelCost() +
                car.getTotalMaintenanceCost() +
                car.getTotalInsuranceCost() +
                car.getTotalTaxCost();
        car.setTotalCost(total);
    }
}