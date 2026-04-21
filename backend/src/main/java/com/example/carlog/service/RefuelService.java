package com.example.carlog.service;

import com.example.carlog.dto.RefuelDTO;
import com.example.carlog.model.Refuel;
import com.example.carlog.model.Car;
import com.example.carlog.model.User;
import com.example.carlog.repository.RefuelRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Service
@AllArgsConstructor
public class RefuelService {

    private RefuelRepository repository;
    private CarService carService;

    public Refuel findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Запись не найдена"));
    }

    public List<Refuel> getRefuelsByCar(Car car, User user) {
        carService.checkAccess(car, user);
        return repository.findByCarOrderByDateDesc(car);
    }

    public List<Refuel> getRefuelsByDatePeriod(Car car, LocalDate startDate, LocalDate endDate, User user) {
        carService.checkAccess(car, user);

        LocalDateTime startDateTime = startDate.atStartOfDay();
        LocalDateTime endDateTime = endDate.atTime(LocalTime.MAX);

        return repository.findByCarAndDateBetweenOrderByDateDesc(car, startDateTime, endDateTime);
    }

    public Refuel create(RefuelDTO refuelDetails, User user) {
        Refuel refuel = new Refuel();

        Car car = carService.findById(refuelDetails.getCarId());
        carService.checkAccess(car, user);

        refuel.setDate(refuelDetails.getDate());
        refuel.setMileage(refuelDetails.getMileage());
        refuel.setLiters(refuelDetails.getLiters());
        refuel.setPricePerLiter(refuelDetails.getPricePerLiter());
        refuel.setTotalCost(refuelDetails.getLiters() * refuelDetails.getPricePerLiter());
        refuel.setIsFullTank(refuelDetails.getIsFullTank());
        refuel.setGasStation(refuelDetails.getGasStation());
        refuel.setNotes(refuelDetails.getNotes());
        refuel.setCar(car);

        if (refuelDetails.getMileage() > car.getCurrentMileage()) {
            carService.updateMileage(car, refuelDetails.getMileage(), car.getUser());
        }

        return repository.save(refuel);
    }

    public Refuel update(Refuel refuel, RefuelDTO refuelDetails, User user) {
        carService.checkAccess(refuel.getCar(), user);

        refuel.setDate(refuelDetails.getDate());
        refuel.setMileage(refuelDetails.getMileage());
        refuel.setLiters(refuelDetails.getLiters());
        refuel.setPricePerLiter(refuelDetails.getPricePerLiter());
        refuel.setTotalCost(refuelDetails.getLiters() * refuelDetails.getPricePerLiter());
        refuel.setIsFullTank(refuelDetails.getIsFullTank());
        refuel.setGasStation(refuelDetails.getGasStation());
        refuel.setNotes(refuelDetails.getNotes());

        return repository.save(refuel);
    }

    public void delete(Refuel refuel) {
        repository.delete(refuel);
    }
}