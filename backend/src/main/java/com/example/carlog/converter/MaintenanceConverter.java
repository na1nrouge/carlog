package com.example.carlog.converter;

import com.example.carlog.model.Maintenance;
import com.example.carlog.service.MaintenanceService;
import lombok.AllArgsConstructor;
import org.springframework.core.convert.converter.Converter;
import org.springframework.stereotype.Component;

@Component
@AllArgsConstructor
public class MaintenanceConverter implements Converter<String, Maintenance> {

    private MaintenanceService service;

    @Override
    public Maintenance convert(String source) {
        return service.findById(Long.parseLong(source));
    }
}
