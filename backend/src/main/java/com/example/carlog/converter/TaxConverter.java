package com.example.carlog.converter;

import com.example.carlog.model.Tax;
import com.example.carlog.service.TaxService;
import lombok.AllArgsConstructor;
import org.springframework.core.convert.converter.Converter;
import org.springframework.stereotype.Component;

@Component
@AllArgsConstructor
public class TaxConverter implements Converter<String, Tax> {

    private TaxService service;

    @Override
    public Tax convert(String source) {
        return service.findById(Long.parseLong(source));
    }
}
