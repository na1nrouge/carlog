package com.example.carlog.repository;

import com.example.carlog.model.Car;
import com.example.carlog.model.Maintenance;
import com.example.carlog.model.enums.MaintenanceType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface MaintenanceRepository extends JpaRepository<Maintenance, Long> {
    List<Maintenance> findByCarOrderByDateDesc(Car car);
    List<Maintenance> findByCarAndDateBetweenOrderByDateDesc(Car car, LocalDate startDate, LocalDate endDate);
    List<Maintenance> findByCarAndTypeOrderByDateDesc(Car car, MaintenanceType type);
}
