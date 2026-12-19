package com.healthcare.appointment.controller;

import com.healthcare.appointment.annotation.ErrorResponses;
import com.healthcare.appointment.enums.CancelledBy;
import com.healthcare.appointment.payload.dto.success.ResponseWrapper;
import com.healthcare.appointment.payload.request.BookAppointmentRequest;
import com.healthcare.appointment.payload.request.CancelAppointmentRequest;
import com.healthcare.appointment.payload.response.AppointmentResponse;
import com.healthcare.appointment.payload.response.SlotResponse;
import com.healthcare.appointment.service.AppointmentService;
import com.healthcare.appointment.util.ResponseUtil;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appointment")
@RequiredArgsConstructor
@Tag(name = "Appointments", description = "Endpoints for booking and managing appointments")
@ErrorResponses
public class AppointmentController {

  private final AppointmentService appointmentService;

  @GetMapping("/slots/{doctorId}/{clinicId}")
  @PreAuthorize("hasAuthority('ROLE_PATIENT')")
  @Operation(
      summary = "Get available slots",
      description = "Returns all AVAILABLE slots for a specific doctor and clinic on a given date and ")
  @ApiResponse(responseCode = "200", description = "Slots fetched successfully")
  public ResponseEntity<ResponseWrapper<List<SlotResponse>>> getAvailableSlots(
      @Parameter(description = "Doctor's profile ID") @PathVariable String doctorId,
      @Parameter(description = "Clinic ID") @PathVariable String clinicId,
      @Parameter(description = "Date to fetch slots for (YYYY-MM-DD)")
      @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
    var response = appointmentService.getAvailableSlots(doctorId, clinicId, date);
    return ResponseUtil.ok("Slots fetched successfully!", response);
  }

  @GetMapping("/slots/{doctorId}/{clinicId}/availability")
  @PreAuthorize("hasAuthority('ROLE_PATIENT')")
  @Operation(
      summary = "Get dates with available slots",
      description = "Returns dates with at least one AVAILABLE slot in the requested date range.")
  @ApiResponse(responseCode = "200", description = "Available slot dates fetched successfully")
  public ResponseEntity<ResponseWrapper<List<LocalDate>>> getAvailableSlotDates(
      @Parameter(description = "Doctor's profile ID") @PathVariable String doctorId,
      @Parameter(description = "Clinic ID") @PathVariable String clinicId,
      @Parameter(description = "First date to include (YYYY-MM-DD)")
      @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fromDate,
      @Parameter(description = "Last date to include (YYYY-MM-DD)")
      @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate toDate) {
    var dates = appointmentService.getAvailableSlotDates(doctorId, clinicId, fromDate, toDate);
    return ResponseUtil.ok("Available slot dates fetched successfully!", dates);
  }

  @PostMapping("/book")
  @PreAuthorize("hasAuthority('ROLE_PATIENT')")
  @Operation(
      summary = "Book an appointment",
      description = "Books an appointment against an available slot.")
  @ApiResponse(responseCode = "201", description = "Appointment booked successfully")
  @ApiResponse(
      responseCode = "400", description = "Validation failed or slot is unavailable",
      content = @Content(schema = @Schema(ref = "#/components/schemas/ErrorResponse")))
  @ApiResponse(
      responseCode = "404", description = "Slot not found",
      content = @Content(schema = @Schema(ref = "#/components/schemas/ErrorResponse")))
  @ApiResponse(
      responseCode = "409", description = "Slot already booked — optimistic lock conflict",
      content = @Content(schema = @Schema(ref = "#/components/schemas/ErrorResponse")))
  public ResponseEntity<ResponseWrapper<AppointmentResponse>> bookAppointment(
      @AuthenticationPrincipal String userId,
      @Valid @RequestBody BookAppointmentRequest request) {
    var response = appointmentService.bookAppointment(userId, request);
    return ResponseUtil.created("Appointment booked successfully!", response);
  }

  @GetMapping("/{appointmentId}")
  @PreAuthorize("hasAnyAuthority('ROLE_PATIENT', 'ROLE_DOCTOR')")
  @Operation(
      summary = "Get appointment details",
      description = "Returns details of a specific appointment")
  @ApiResponse(responseCode = "200", description = "Appointment fetched successfully")
  @ApiResponse(
      responseCode = "404", description = "Appointment not found",
      content = @Content(schema = @Schema(ref = "#/components/schemas/ErrorResponse")))
  public ResponseEntity<ResponseWrapper<AppointmentResponse>> getAppointment(
      @Parameter(description = "Appointment ID") @PathVariable String appointmentId) {

    var response = appointmentService.getAppointment(appointmentId);
    return ResponseUtil.ok("Appointment fetched successfully!", response);
  }

  @PatchMapping("/{appointmentId}/cancel")
  @PreAuthorize("hasAnyAuthority('ROLE_PATIENT', 'ROLE_DOCTOR')")
  @Operation(summary = "Cancel an appointment", description = "Cancels an appointment.")
  @ApiResponse(responseCode = "200", description = "Appointment cancelled successfully")
  @ApiResponse(
      responseCode = "404", description = "Appointment not found",
      content = @Content(schema = @Schema(ref = "#/components/schemas/ErrorResponse")))
  public ResponseEntity<ResponseWrapper<AppointmentResponse>> cancelAppointment(
      @AuthenticationPrincipal String userId,
      @Parameter(description = "Appointment ID to cancel") @PathVariable String appointmentId,
      @Parameter(description = "Role of the user cancelling — ROLE_PATIENT or ROLE_DOCTOR")
      @RequestHeader("X-User-Role") String role,
      @RequestBody(required = false) CancelAppointmentRequest request) {

    CancelledBy cancelledBy = role.equals("ROLE_DOCTOR")
        ? CancelledBy.DOCTOR : CancelledBy.PATIENT;
    var req = request != null
        ? request : new CancelAppointmentRequest(null);
    var response = appointmentService.cancelAppointment(
        appointmentId, userId, cancelledBy, req);
    return ResponseUtil.ok("Appointment cancelled successfully!", response);
  }

  @PatchMapping("/{appointmentId}/complete")
  @PreAuthorize("hasAuthority('ROLE_DOCTOR')")
  @Operation(summary = "Complete an appointment", description = "Marks an appointment as COMPLETED.")
  @ApiResponse(responseCode = "200", description = "Appointment marked as completed")
  @ApiResponse(
      responseCode = "404",
      description = "Appointment not found",
      content = @Content(schema = @Schema(ref = "#/components/schemas/ErrorResponse")))
  public ResponseEntity<ResponseWrapper<AppointmentResponse>> completeAppointment(
      @AuthenticationPrincipal String userId,
      @Parameter(description = "Appointment ID to mark as completed")
      @PathVariable String appointmentId) {

    var response = appointmentService.completeAppointment(appointmentId, userId);
    return ResponseUtil.ok("Appointment completed successfully!", response);
  }

  @PatchMapping("/{appointmentId}/no-show")
  @PreAuthorize("hasAuthority('ROLE_DOCTOR')")
  @Operation(
      summary = "Mark appointment as no-show",
      description = "Marks an appointment as NO_SHOW when the patient did not attend.")
  @ApiResponse(responseCode = "200", description = "Appointment marked as no-show")
  @ApiResponse(
      responseCode = "404", description = "Appointment not found",
      content = @Content(schema = @Schema(ref = "#/components/schemas/ErrorResponse")))
  public ResponseEntity<ResponseWrapper<AppointmentResponse>> markNoShow(
      @AuthenticationPrincipal String userId,
      @Parameter(description = "Appointment ID to mark as no-show")
      @PathVariable String appointmentId) {
    var response = appointmentService.markNoShow(appointmentId, userId);
    return ResponseUtil.ok("Appointment marked as no-show successfully!", response);
  }

  @GetMapping("/patient/history")
  @PreAuthorize("hasAuthority('ROLE_PATIENT')")
  @Operation(
      summary = "Get patient appointment history",
      description = "Returns paginated appointment history for the authenticated patient")
  @ApiResponse(responseCode = "200", description = "History fetched successfully")
  public ResponseEntity<ResponseWrapper<Map<String, Object>>> getPatientHistory(
      @AuthenticationPrincipal String userId,
      @Parameter(description = "0-based page number", example = "0")
      @RequestParam(defaultValue = "0") int page,

      @Parameter(description = "Page size", example = "10")
      @RequestParam(defaultValue = "10") int size) {

    Page<AppointmentResponse> responses =
        appointmentService.getPatientHistory(userId, page, size);
    return ResponseUtil.paginated("Patient's history fetched successfully!", responses);
  }

  @GetMapping("/doctor/today")
  @PreAuthorize("hasAuthority('ROLE_DOCTOR')")
  @Operation(
      summary = "Get doctor's today appointments",
      description = "Returns all appointments scheduled for today for the authenticated doctor")
  @ApiResponse(responseCode = "200", description = "Today's appointments fetched successfully")
  public ResponseEntity<ResponseWrapper<List<AppointmentResponse>>> getDoctorTodayAppointments(
      @AuthenticationPrincipal String userId) {
    var response = appointmentService.getDoctorTodayAppointments(userId);
    return ResponseUtil.ok("Today's appointments fetched successfully!", response);
  }

  @GetMapping("/doctor/history")
  @PreAuthorize("hasAuthority('ROLE_DOCTOR')")
  @Operation(
      summary = "Get doctor appointment history",
      description = "Returns paginated appointment history for the authenticated doctor")
  @ApiResponse(responseCode = "200", description = "History fetched successfully")
  public ResponseEntity<ResponseWrapper<Map<String, Object>>> getDoctorHistory(
      @AuthenticationPrincipal String userId,
      @Parameter(description = "0-based page number", example = "0")
      @RequestParam(defaultValue = "0") int page,
      @Parameter(description = "Page size", example = "10")
      @RequestParam(defaultValue = "10") int size) {
    Page<AppointmentResponse> result = appointmentService.getDoctorHistory(userId, page, size);
    return ResponseUtil.paginated("Doctor's history fetched successfully", result);
  }
}