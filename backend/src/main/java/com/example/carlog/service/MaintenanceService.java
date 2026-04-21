package com.example.carlog.service;

import com.example.carlog.dto.MaintenanceDTO;
import com.example.carlog.model.Maintenance;
import com.example.carlog.model.Car;
import com.example.carlog.model.User;
import com.example.carlog.model.enums.MaintenanceType;
import com.example.carlog.repository.MaintenanceRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@AllArgsConstructor
public class MaintenanceService {

    private MaintenanceRepository repository;
    private CarService carService;

    public Maintenance findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Запись не найдена"));
    }

    public List<Maintenance> getMaintenancesByCar(Car car, User user) {
        carService.checkAccess(car, user);
        return repository.findByCarOrderByDateDesc(car);
    }

    public List<Maintenance> getMaintenancesByDatePeriod(Car car, LocalDate startDate, LocalDate endDate, User user) {
        carService.checkAccess(car, user);
        return repository.findByCarAndDateBetweenOrderByDateDesc(car, startDate, endDate);
    }

    public List<Maintenance> getMaintenancesByType(Car car, String type, User user) {
        carService.checkAccess(car, user);
        return repository.findByCarAndTypeOrderByDateDesc(car, MaintenanceType.valueOf(type));
    }

    public Maintenance create(MaintenanceDTO maintenanceDetails, User user) {
        Maintenance maintenance = new Maintenance();

        Car car = carService.findById(maintenanceDetails.getCarId());
        carService.checkAccess(car, user);

        maintenance.setDate(maintenanceDetails.getDate());
        maintenance.setMileage(maintenanceDetails.getMileage());
        maintenance.setType(maintenanceDetails.getType());
        maintenance.setDescription(maintenanceDetails.getDescription());
        maintenance.setCost(maintenanceDetails.getCost());
        maintenance.setServiceCenter(maintenanceDetails.getServiceCenter());
        maintenance.setNotes(maintenanceDetails.getNotes());
        maintenance.setCar(car);

        if (maintenance.getMileage() > car.getCurrentMileage()) {
            carService.updateMileage(car, maintenance.getMileage(), user);
        }

        return repository.save(maintenance);
    }

    public Maintenance update(Maintenance maintenance, MaintenanceDTO maintenanceDetails, User user) {
        carService.checkAccess(maintenance.getCar(), user);

        maintenance.setDate(maintenanceDetails.getDate());
        maintenance.setMileage(maintenanceDetails.getMileage());
        maintenance.setType(maintenanceDetails.getType());
        maintenance.setDescription(maintenanceDetails.getDescription());
        maintenance.setCost(maintenanceDetails.getCost());
        maintenance.setServiceCenter(maintenanceDetails.getServiceCenter());
        maintenance.setNotes(maintenanceDetails.getNotes());

        return repository.save(maintenance);
    }

    public void delete(Maintenance maintenance) {
        repository.delete(maintenance);
    }
}