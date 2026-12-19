package com.healthcare.admin.payload.response;

import io.swagger.v3.oas.annotations.media.Schema;

import java.time.Instant;
import java.util.List;

@Schema(
    name = "PendingDoctorResponse",
    description = "Detailed information of a doctor pending verification, including uploaded documents")
public record PendingDoctorResponse(

    @Schema(description = "Unique identifier of the doctor")
    String id,

    @Schema(description = "Associated user ID of the doctor")
    String userId,

    @Schema(description = "Doctor's first name")
    String firstName,

    @Schema(description = "Doctor's last name")
    String lastName,

    @Schema(description = "Contact phone number")
    String phoneNumber,

    @Schema(description = "Medical specialization")
    String specialization,

    @Schema(description = "Highest qualification")
    String qualification,

    @Schema(description = "Timestamp when the doctor profile was created")
    Instant createdAt,

    @Schema(description = "List of documents submitted by the doctor for verification")
    List<DoctorDocumentResponse> documents) {
}