package com.example.carlog.service;

import com.example.carlog.dto.InsuranceDTO;
import com.example.carlog.model.Insurance;
import com.example.carlog.model.Car;
import com.example.carlog.model.User;
import com.example.carlog.repository.InsuranceRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@AllArgsConstructor
public class InsuranceService {

    private InsuranceRepository repository;
    private CarService carService;

    public Insurance findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Запись не найдена"));
    }

    public List<Insurance> getInsurancesByCar(Car car, User user) {
        carService.checkAccess(car, user);
        List<Insurance> insurances = repository.findByCar(car);
        for (Insurance insurance : insurances) {
            calculateInsuranceStatus(insurance);
        }
        return insurances;
    }

    public List<Insurance> getExpiringInsurances(Car car, int days, User user) {
        carService.checkAccess(car, user);

        LocalDate today = LocalDate.now();
        LocalDate thresholdDate = today.plusDays(days);

        List<Insurance> expiringInsurances = repository.findExpiringInsurances(car, today, thresholdDate);
        for (Insurance insurance : expiringInsurances) {
            calculateInsuranceStatus(insurance);
        }
        return expiringInsurances;
    }

    public Insurance create(InsuranceDTO insuranceDetails, User user) {
        Insurance insurance = new Insurance();
        
        Car car = carService.findById(insuranceDetails.getCarId());
        carService.checkAccess(car, user);
        
        insurance.setPolicyNumber(insuranceDetails.getPolicyNumber());
        insurance.setType(insuranceDetails.getType());
        insurance.setStartDate(insuranceDetails.getStartDate());
        insurance.setEndDate(insuranceDetails.getEndDate());
        insurance.setCost(insuranceDetails.getCost());
        insurance.setCompany(insuranceDetails.getCompany());
        insurance.setNotes(insuranceDetails.getNotes());
        insurance.setCar(car);

        Insurance savedInsurance = repository.save(insurance);
        calculateInsuranceStatus(savedInsurance);
        return savedInsurance;
    }

    public Insurance update(Insurance insurance, InsuranceDTO insuranceDetails, User user) {
        carService.checkAccess(insurance.getCar(), user);

        insurance.setPolicyNumber(insuranceDetails.getPolicyNumber());
        insurance.setType(insuranceDetails.getType());
        insurance.setStartDate(insuranceDetails.getStartDate());
        insurance.setEndDate(insuranceDetails.getEndDate());
        insurance.setCost(insuranceDetails.getCost());
        insurance.setCompany(insuranceDetails.getCompany());
        insurance.setNotes(insuranceDetails.getNotes());

        Insurance updatedInsurance = repository.save(insurance);
        calculateInsuranceStatus(updatedInsurance);
        return updatedInsurance;
    }

    public void delete(Insurance insurance) {
        repository.delete(insurance);
    }

    private void calculateInsuranceStatus(Insurance insurance) {
        LocalDate today = LocalDate.now();
        LocalDate endDate = insurance.getEndDate();

        boolean isActive = endDate.isAfter(today) || endDate.isEqual(today);
        insurance.setIsActive(isActive);

        if (isActive) {
            long daysLeft = ChronoUnit.DAYS.between(today, endDate);
            insurance.setDaysLeft(daysLeft);
            insurance.setStatus("Действует (" + daysLeft + " дн.)");
        } else {
            insurance.setDaysLeft(0L);
            insurance.setStatus("Истекла");
        }
    }
}