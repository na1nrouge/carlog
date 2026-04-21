package com.example.carlog.converter;

import com.example.carlog.model.Car;
import com.example.carlog.service.CarService;
import lombok.AllArgsConstructor;
import org.springframework.core.convert.converter.Converter;
import org.springframework.stereotype.Component;

@Component
@AllArgsConstructor
public class CarConverter implements Converter<String, Car> {

    private CarService service;

    @Override
    public Car convert(String source) {
        return service.findById(Long.parseLong(source));
    }
}
