package com.healthcare.notification.payload.response;

import com.healthcare.notification.enums.NotificationCategory;
import com.healthcare.notification.enums.NotificationType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;

import java.time.Instant;

@Schema(description = "Notification details returned to the authenticated user")
@Builder
public record NotificationResponse(

    @Schema(description = "Notification document ID")
    String id,

    @Schema(description = "User ID of the notification recipient")
    String recipientId,

    @Schema(description = "Role of the recipient")
    String recipientRole,

    @Schema(description = "Specific event that triggered this notification")
    NotificationType type,

    @Schema(description = "Broad category for grouping notifications")
    NotificationCategory category,

    @Schema(description = "Short title shown in the notification list")
    String title,

    @Schema(description = "Full notification message body")
    String body,

    @Schema(description = "ID of the domain object this notification relates to. " +
        "For appointment events this is the appointmentId. ")
    String referenceId,

    @Schema(description = "Whether the notification has been read by the recipient")
    boolean isRead,

    @Schema(description = "Timestamp when the notification was created")
    Instant createdAt) {
}