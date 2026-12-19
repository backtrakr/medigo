package com.healthcare.appointment.exception.handler;

import com.healthcare.appointment.enums.ErrorCode;
import com.healthcare.appointment.exception.BaseException;
import com.healthcare.appointment.payload.dto.error.ErrorDetail;
import com.healthcare.appointment.payload.dto.error.ErrorResponse;
import com.healthcare.appointment.payload.dto.error.FieldError;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolationException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataAccessException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

import java.util.List;

@RestControllerAdvice
@Slf4j
public class GlobalExceptionHandler {

  private static final String MALFORMED_REQUEST_MESSAGE = "Malformed or invalid request";

  // ---------- Domain ----------

  @ExceptionHandler(BaseException.class)
  public ResponseEntity<ErrorResponse> handleBaseException(BaseException ex, HttpServletRequest request) {
    log.warn("Domain exception at {}: [{}] {}",
        request.getRequestURI(), ex.getErrorCode(), ex.getResolvedMessage());

    return build(
        ResponseEntity.status(ex.getErrorCode().getType().getStatusCode()),
        ex.getErrorCode(),
        ex.getResolvedMessage(),
        null,
        request);
  }

  // ---------- Validation / bad input (400) ----------

  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ResponseEntity<ErrorResponse> handleValidationException(MethodArgumentNotValidException ex,
                                                                 HttpServletRequest request) {
    List<FieldError> fieldErrors = ex.getBindingResult().getFieldErrors().stream()
        .map(error -> new FieldError(error.getField(), error.getDefaultMessage()))
        .toList();

    return build(ResponseEntity.badRequest(), ErrorCode.VALIDATION_FAILED, null, fieldErrors, request);
  }

  @ExceptionHandler(ConstraintViolationException.class)
  public ResponseEntity<ErrorResponse> handleConstraintViolation(ConstraintViolationException ex,
                                                                 HttpServletRequest request) {
    List<FieldError> fieldErrors = ex.getConstraintViolations().stream()
        .map(v -> new FieldError(v.getPropertyPath().toString(), v.getMessage()))
        .toList();

    return build(ResponseEntity.badRequest(), ErrorCode.VALIDATION_FAILED, null, fieldErrors, request);
  }

  @ExceptionHandler({
      HttpMessageNotReadableException.class,
      MissingServletRequestParameterException.class,
      MethodArgumentTypeMismatchException.class
  })
  public ResponseEntity<ErrorResponse> handleMalformedRequest(Exception ex, HttpServletRequest request) {
    log.warn("Bad request at {}: {}", request.getRequestURI(), ex.getMessage());
    return build(ResponseEntity.badRequest(), ErrorCode.VALIDATION_FAILED, MALFORMED_REQUEST_MESSAGE, null, request);
  }

  // ---------- Infrastructure (500) ----------

  @ExceptionHandler(DataAccessException.class)
  public ResponseEntity<ErrorResponse> handleDataAccess(DataAccessException ex, HttpServletRequest request) {
    // Full detail goes to the logs only, never to the client.
    log.error("Data access failure at {}: {}",
        request.getRequestURI(), ex.getMostSpecificCause().getMessage(), ex);

    return build(ResponseEntity.internalServerError(), ErrorCode.INTERNAL_ERROR, null, null, request);
  }

  @ExceptionHandler(Exception.class)
  public ResponseEntity<ErrorResponse> handleUnexpected(Exception ex, HttpServletRequest request) {
    log.error("Unhandled exception at {}", request.getRequestURI(), ex);

    return build(ResponseEntity.internalServerError(), ErrorCode.INTERNAL_ERROR, null, null, request);
  }

  // ---------- Single place where the response is assembled ----------
  private ResponseEntity<ErrorResponse> build(ResponseEntity.BodyBuilder status,
                                              ErrorCode code,
                                              String message,
                                              List<FieldError> errors,
                                              HttpServletRequest request) {
    var detail = ErrorDetail.builder()
        .code(code)
        .message(message)
        .path(request.getRequestURI())
        .errors(errors)
        .build();

    return status.body(ErrorResponse.of(detail));
  }
}