package com.example.carlog.repository;

import com.example.carlog.model.Car;
import com.example.carlog.model.Refuel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface RefuelRepository extends JpaRepository<Refuel, Long> {
    List<Refuel> findByCarOrderByDateDesc(Car car);
    List<Refuel> findByCarAndDateBetweenOrderByDateDesc(Car car, LocalDateTime startDate, LocalDateTime endDate);
}
