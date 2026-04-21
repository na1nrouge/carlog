package com.example.carlog.repository;

import com.example.carlog.model.Car;
import com.example.carlog.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CarRepository extends JpaRepository<Car, Long> {

    List<Car> findAllByUser(User user);

    @Query("SELECT COALESCE(SUM(r.totalCost), 0) FROM Refuel r WHERE r.car.id = :carId")
    Double getTotalRefuelCostByCarId(@Param("carId") Long carId);

    @Query("SELECT COALESCE(SUM(m.cost), 0) FROM Maintenance m WHERE m.car.id = :carId")
    Double getTotalMaintenanceCostByCarId(@Param("carId") Long carId);

    @Query("SELECT COALESCE(SUM(i.cost), 0) FROM Insurance i WHERE i.car.id = :carId")
    Double getTotalInsuranceCostByCarId(@Param("carId") Long carId);

    @Query("SELECT COALESCE(SUM(t.amount), 0) FROM Tax t WHERE t.car.id = :carId")
    Double getTotalTaxCostByCarId(@Param("carId") Long carId);
}
