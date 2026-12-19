package com.healthcare.appointment.payload.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;

@Schema(description = "Request payload for booking an appointment")
public record BookAppointmentRequest(

    @NotNull(message = "Slot ID is required")
    @Schema(description = "ID of the available slot to book")
    String slotId) {
}