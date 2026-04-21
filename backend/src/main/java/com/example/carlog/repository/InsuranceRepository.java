package com.example.carlog.repository;

import com.example.carlog.model.Car;
import com.example.carlog.model.Insurance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface InsuranceRepository extends JpaRepository<Insurance, Long> {

    List<Insurance> findByCar(Car car);

    @Query("SELECT i FROM Insurance i WHERE i.car = :car AND i.endDate BETWEEN :today AND :thresholdDate")
    List<Insurance> findExpiringInsurances(
            @Param("car") Car car,
            @Param("today") LocalDate today,
            @Param("thresholdDate") LocalDate thresholdDate);

    @Query("SELECT i FROM Insurance i WHERE i.car = :car AND i.endDate >= :today")
    List<Insurance> findActiveInsurances(@Param("car") Car car, @Param("today") LocalDate today);
}
