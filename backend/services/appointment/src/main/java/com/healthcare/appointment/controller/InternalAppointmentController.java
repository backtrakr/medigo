package com.healthcare.appointment.controller;

import com.healthcare.appointment.payload.request.ConfirmPaymentRequest;
import com.healthcare.appointment.payload.request.GenerateSlotsRequest;
import com.healthcare.appointment.payload.response.AppointmentResponse;
import com.healthcare.appointment.service.AppointmentService;
import com.healthcare.appointment.service.SlotGenerationService;
import jakarta.validation.Valid;

import java.time.DayOfWeek;
import java.util.Map;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/internal/appointment")
@Slf4j @RequiredArgsConstructor
public class InternalAppointmentController {

  private final AppointmentService appointmentService;
  private final SlotGenerationService slotGenerationService;

  @PostMapping("/slots/generate")
  public ResponseEntity<Map<String, Object>> generateSlots(
      @Valid @RequestBody GenerateSlotsRequest request) {
    int slotsCreated = slotGenerationService.generateSlots(request);
    return ResponseEntity.ok(
        Map.of(
            "message", "Slots generated successfully", "slotsCreated", slotsCreated));
  }

  @DeleteMapping("/slots/cancel-available/{clinicId}/{dayOfWeek}")
  public ResponseEntity<Map<String, Object>> cancelAvailableSlotsForDay(
      @PathVariable String clinicId,
      @PathVariable String dayOfWeek) {
    DayOfWeek day;
    try {
      day = DayOfWeek.valueOf(dayOfWeek.toUpperCase());
    } catch (IllegalArgumentException e) {
      log.warn("Invalid dayOfWeek received — value: {}", dayOfWeek);
      return ResponseEntity.badRequest()
          .body(
              Map.of(
                  "message", "Invalid day of week: " + dayOfWeek,
                  "validValues", "MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY"));
    }

    int cancelled = slotGenerationService.cancelAvailableSlotsForDay(clinicId, day);

    log.info("Slot cancellation complete via internal API — clinicId: {}, day: {}, cancelled: {}",
        clinicId, dayOfWeek, cancelled);
    return ResponseEntity.ok(
        Map.of(
            "message", "Available slots cancelled successfully",
            "clinicId", clinicId,
            "dayOfWeek", dayOfWeek,
            "cancelledCount", cancelled));
  }

  @PostMapping("/confirm-payment")
  public ResponseEntity<AppointmentResponse> confirmPayment(
      @Valid @RequestBody ConfirmPaymentRequest request) {
    return ResponseEntity.ok(appointmentService.confirmPayment(request));
  }

  @GetMapping("/{appointmentId}")
  public ResponseEntity<AppointmentResponse> getAppointmentDetails(
      @PathVariable String appointmentId) {
    var response = appointmentService.getAppointment(appointmentId);
    return ResponseEntity.ok(response);
  }

  @PostMapping("/{appointmentId}/release-slot")
  public ResponseEntity<Void> releaseSlotAfterRefund(
      @PathVariable String appointmentId) {
    appointmentService.releaseSlotAfterRefund(appointmentId);
    return ResponseEntity.ok().build();
  }
}