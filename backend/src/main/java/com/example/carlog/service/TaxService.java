package com.example.carlog.service;

import com.example.carlog.dto.TaxDTO;
import com.example.carlog.model.Tax;
import com.example.carlog.model.Car;
import com.example.carlog.model.User;
import com.example.carlog.repository.TaxRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@AllArgsConstructor
public class TaxService {

    private TaxRepository repository;
    private CarService carService;

    public Tax findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Запись не найдена"));
    }

    public List<Tax> getTaxesByCar(Car car, User user) {
        carService.checkAccess(car, user);
        return repository.findByCar(car);
    }

    public Tax getTaxByCarAndYear(Car car, Integer year, User user) {
        carService.checkAccess(car, user);

        List<Tax> taxes = repository.findByCar(car);

        for (Tax tax : taxes) {
            if (tax.getYear().equals(year)) {
                return tax;
            }
        }

        return null;
    }

    public List<Tax> getTaxesByPaymentPeriod(Car car, LocalDate startDate, LocalDate endDate, User user) {
        carService.checkAccess(car, user);

        List<Tax> allTaxes = repository.findByCar(car);
        List<Tax> filteredTaxes = new java.util.ArrayList<>();

        for (Tax tax : allTaxes) {
            LocalDate paymentDate = tax.getPaymentDate();
            if ((paymentDate.isAfter(startDate) || paymentDate.isEqual(startDate)) &&
                    (paymentDate.isBefore(endDate) || paymentDate.isEqual(endDate))) {
                filteredTaxes.add(tax);
            }
        }

        return filteredTaxes;
    }

    public Tax create(TaxDTO taxDetails, User user) {
        Tax tax = new Tax();

        Car car = carService.findById(taxDetails.getCarId());
        carService.checkAccess(car, user);

        tax.setYear(taxDetails.getYear());
        tax.setPaymentDate(taxDetails.getPaymentDate());
        tax.setAmount(taxDetails.getAmount());
        tax.setNotes(taxDetails.getNotes());
        tax.setCar(car);

        return repository.save(tax);
    }

    public Tax update(Tax tax, TaxDTO taxDetails, User user) {
        carService.checkAccess(tax.getCar(), user);

        tax.setYear(taxDetails.getYear());
        tax.setPaymentDate(taxDetails.getPaymentDate());
        tax.setAmount(taxDetails.getAmount());
        tax.setNotes(taxDetails.getNotes());

        return repository.save(tax);
    }

    public void delete(Tax tax) {
        repository.delete(tax);
    }
}
