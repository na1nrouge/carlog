package com.example.carlog.converter;

import com.example.carlog.model.Insurance;
import com.example.carlog.service.InsuranceService;
import lombok.AllArgsConstructor;
import org.springframework.core.convert.converter.Converter;
import org.springframework.stereotype.Component;

@Component
@AllArgsConstructor
public class InsuranceConverter implements Converter<String, Insurance> {

    private InsuranceService service;

    @Override
    public Insurance convert(String source) {
        return service.findById(Long.parseLong(source));
    }
}
