package com.healthcare.admin.controller;

import com.healthcare.admin.annotation.AdminErrorResponse;
import com.healthcare.admin.payload.dto.success.ResponseWrapper;
import com.healthcare.admin.payload.request.RejectDoctorRequest;
import com.healthcare.admin.payload.response.OverviewResponse;
import com.healthcare.admin.payload.response.PendingDoctorResponse;
import com.healthcare.admin.service.AdminService;
import com.healthcare.admin.util.ResponseUtil;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasAuthority('ROLE_ADMIN')")
@RequiredArgsConstructor
@Tag(
    name = "Admin",
    description = "Administrative endpoints for managing doctors, verifications, and platform analytics.")
@AdminErrorResponse
public class AdminController {

  private final AdminService adminService;

  @GetMapping("/doctors/pending")
  @Operation(
      summary = "Get pending doctor verifications",
      description = "Returns doctors in PENDING_VERIFICATION status, including submitted documents for review")
  @ApiResponse(responseCode = "200", description = "Pending doctors fetched successfully")
  public ResponseEntity<ResponseWrapper<List<PendingDoctorResponse>>> getPendingDoctors() {
    var response = adminService.getPendingDoctors();

    return ResponseUtil.ok(
        "The doctor list for Pending Verification was fetched successfully.",
        response);
  }

  @PatchMapping("/doctors/{doctorId}/verify")
  @Operation(
      summary = "Approve doctor verification",
      description = "Approves a doctor and activates their account")
  @ApiResponse(responseCode = "200", description = "Doctor verified successfully")
  @ApiResponse(
      responseCode = "404", description = "Doctor not found",
      content = @Content(schema = @Schema(ref = "#/components/schemas/ErrorResponse")))
  public ResponseEntity<Void> verifyDoctor(
      @Parameter(description = "Unique identifier of the doctor to verify")
      @PathVariable String doctorId) {
    adminService.verifyDoctor(doctorId);

    return ResponseEntity.ok().build();
  }

  @PatchMapping("/doctors/{doctorId}/reject")
  @Operation(
      summary = "Reject doctor verification",
      description = "Rejects a doctor's verification request.")
  @ApiResponse(responseCode = "204", description = "Doctor rejected successfully")
  @ApiResponse(
      responseCode = "404", description = "Doctor not found",
      content = @Content(schema = @Schema(ref = "#/components/schemas/ErrorResponse")))
  public ResponseEntity<Void> rejectDoctor(
      @Parameter(description = "Unique identifier of the doctor to reject")
      @PathVariable String doctorId,

      @io.swagger.v3.oas.annotations.parameters.RequestBody(
          description = "Rejection details including reason",
          required = true,
          content = @Content(schema = @Schema(implementation = RejectDoctorRequest.class)))
      @Valid @RequestBody RejectDoctorRequest request) {
    adminService.rejectDoctor(doctorId, request.reason());

    return ResponseEntity.noContent().build();
  }

  @GetMapping("/analytics/overview")
  @Operation(
      summary = "Get platform overview metrics",
      description = """
          Returns aggregated statistics for the admin dashboard.
          This includes - total number of doctors, patients and number of pending verification.
          """)
  @ApiResponse(responseCode = "200", description = "Overview metrics fetched successfully")
  public ResponseEntity<ResponseWrapper<OverviewResponse>> getOverview() {
    var response = adminService.getOverview();

    return ResponseUtil.ok("Overview metrics fetched successfully", response);
  }
}