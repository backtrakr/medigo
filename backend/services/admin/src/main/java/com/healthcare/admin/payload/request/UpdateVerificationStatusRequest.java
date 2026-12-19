package com.healthcare.admin.payload.request;

import jakarta.validation.constraints.NotNull;
import io.swagger.v3.oas.annotations.media.Schema;

@Schema(
    name = "UpdateVerificationStatusRequest",
    description = "Request payload used by admin to approve or reject doctor verification")
public record UpdateVerificationStatusRequest(

    @NotNull
    @Schema(description = "Indicates whether the doctor verification is approved or rejected")

    boolean approved,

    @Schema(description = "Reason for rejection. Required only when approved is false")
    String rejectionReason) {
}