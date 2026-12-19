package com.healthcare.notification.controller;

import com.healthcare.notification.annotation.ErrorResponses;
import com.healthcare.notification.payload.dto.success.ResponseWrapper;
import com.healthcare.notification.payload.response.NotificationResponse;
import com.healthcare.notification.service.NotificationService;
import com.healthcare.notification.util.ResponseUtil;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/notification")
@PreAuthorize("hasAnyAuthority('ROLE_PATIENT', 'ROLE_DOCTOR')")
@Tag(
    name = "Notifications",
    description = "Endpoints for retrieving and managing notifications.")
@RequiredArgsConstructor
@ErrorResponses
public class NotificationController {

  private final NotificationService notificationService;

  @GetMapping
  @Operation(
      summary = "Get notifications",
      description = "Returns paginated notifications for the authenticated user.")
  @ApiResponse(responseCode = "200", description = "Notifications fetched successfully")
  public ResponseEntity<ResponseWrapper<Map<String, Object>>> getNotifications(
      @AuthenticationPrincipal String userId,
      @Parameter(
          description = "Optional read status filter. true = read only, false = unread only, omit = all")
      @RequestParam(required = false) Boolean isRead,
      @Parameter(description = "0-based page number", example = "0")
      @RequestParam(defaultValue = "0") int page,
      @Parameter(description = "Page size", example = "10")
      @RequestParam(defaultValue = "10") int size) {
    Page<NotificationResponse> result =
        notificationService.getNotifications(userId, isRead, page, size);
    return ResponseUtil.paginated("Notifications fetched successfully", result);
  }

  @GetMapping("/unread-count")
  @Operation(
      summary = "Get unread notification count",
      description = "Returns the count of unread notifications for the authenticated user.")
  @ApiResponse(
      responseCode = "200", description = "Unread count fetched successfully",
      content = @Content(schema = @Schema(example = "{\"success\": true, \"data\": {\"unreadCount\": 5}}")))
  public ResponseEntity<ResponseWrapper<Map<String, Long>>> getUnreadCount(
      @AuthenticationPrincipal String userId) {
    long count = notificationService.getUnreadCount(userId);
    return ResponseUtil.ok("Unread count fetched successfully", Map.of("unreadCount", count));
  }

  @PatchMapping("/{notificationId}/read")
  @Operation(
      summary = "Mark notification as read",
      description = "Marks a single notification as read for the authenticated user.")
  @ApiResponse(responseCode = "200", description = "Notification marked as read successfully")
  @ApiResponse(
      responseCode = "404", description = "Notification not found",
      content = @Content(schema = @Schema(ref = "#/components/schemas/ErrorResponse")))
  public ResponseEntity<ResponseWrapper<NotificationResponse>> markAsRead(
      @AuthenticationPrincipal String userId,
      @Parameter(description = "Notification document ID to mark as read")
      @PathVariable String notificationId
  ) {
    var response = notificationService.markAsRead(notificationId, userId);
    return ResponseUtil.ok("Notification marked as read", response);
  }

  @PatchMapping("/read-all")
  @Operation(
      summary = "Mark all notifications as read",
      description = "Bulk marks all unread notifications as read for the authenticated user"
  )
  @ApiResponse(responseCode = "200", description = "All notifications marked as read")
  public ResponseEntity<ResponseWrapper<Void>> markAllAsRead(@AuthenticationPrincipal String userId) {
    notificationService.markAllAsRead(userId);
    return ResponseUtil.ok("All notifications marked as read");
  }

  @DeleteMapping("/{notificationId}")
  @Operation(
      summary = "Delete a notification",
      description = "Permanently deletes a single notification by ID. ")
  @ApiResponse(responseCode = "204", description = "Notification deleted successfully")
  @ApiResponse(
      responseCode = "404", description = "Notification not found",
      content = @Content(schema = @Schema(ref = "#/components/schemas/ErrorResponse")))
  public ResponseEntity<Void> deleteById(
      @AuthenticationPrincipal String userId,
      @Parameter(description = "Notification document ID to delete")
      @PathVariable String notificationId
  ) {
    notificationService.deleteById(notificationId, userId);
    return ResponseUtil.noContent();
  }

  @DeleteMapping("/all")
  @Operation(
      summary = "Delete all notifications",
      description = "Permanently deletes all notifications for the authenticated user")
  @ApiResponse(responseCode = "204", description = "All notifications deleted successfully")
  public ResponseEntity<Void> deleteAll(@AuthenticationPrincipal String userId) {
    notificationService.deleteAll(userId);
    return ResponseUtil.noContent();
  }
}