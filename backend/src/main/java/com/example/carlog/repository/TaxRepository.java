package com.example.carlog.repository;

import com.example.carlog.model.Car;
import com.example.carlog.model.Tax;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaxRepository extends JpaRepository<Tax, Long> {
    List<Tax> findByCar(Car car);
}
