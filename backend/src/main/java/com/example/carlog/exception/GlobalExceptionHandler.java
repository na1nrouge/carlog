package com.example.carlog.exception;

import com.example.carlog.dto.ResponseMessage;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.List;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<?> handleException(IllegalArgumentException ex) {
        return new ResponseEntity<>(
                new ResponseMessage(ex.getMessage()),
                HttpStatus.BAD_REQUEST
        );
    }

    @ExceptionHandler(EntityNotFoundException.class)
    public ResponseEntity<?> handleException(EntityNotFoundException ex) {
        return new ResponseEntity<>(
                new ResponseMessage(ex.getMessage()),
                HttpStatus.NOT_FOUND
        );
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<?> handleValidationException(MethodArgumentNotValidException ex) {
        StringBuilder errorMessage = new StringBuilder();
        List<FieldError> errors = ex.getBindingResult().getFieldErrors();

        for (int i = 0; i < errors.size(); i++) {
            if (i > 0)
                errorMessage.append(errors.get(i).getDefaultMessage());
            else
                errorMessage.append(errors.get(i).getDefaultMessage());

            if (i != errors.size() - 1)
                errorMessage.append("; ");
        }

        return new ResponseEntity<>(new ResponseMessage(errorMessage.toString()), HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<?> handleException (HttpMessageNotReadableException ex) {
        return new ResponseEntity<>(
                new ResponseMessage("Отсутствует тело запроса или неверный формат данных"),
                HttpStatus.BAD_REQUEST
        );
    }
}
