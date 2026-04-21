package com.example.carlog.converter;

import com.example.carlog.model.Refuel;
import com.example.carlog.service.RefuelService;
import lombok.AllArgsConstructor;
import org.springframework.core.convert.converter.Converter;
import org.springframework.stereotype.Component;

@Component
@AllArgsConstructor
public class RefuelConverter implements Converter<String, Refuel> {

    private RefuelService service;

    @Override
    public Refuel convert(String source) {
        return service.findById(Long.parseLong(source));
    }
}
