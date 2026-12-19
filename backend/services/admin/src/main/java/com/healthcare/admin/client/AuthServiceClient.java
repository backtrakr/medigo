package com.healthcare.admin.client;

import com.healthcare.admin.enums.Role;
import com.healthcare.admin.payload.request.UpdateAccountStatusRequest;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(name = "AUTH", path = "/api/internal")
public interface AuthServiceClient {

  /**
   * Update user's account status
   *
   * @param request Account information for which the status has to be updated
   */
  @PatchMapping("/auth/update-status")
  void updateStatus(@RequestBody UpdateAccountStatusRequest request);

  /**
   * Count number of users wrt to a particular role.
   * This information will be used to show total no of user's in the system.
   *
   * @param role the role of user for which the count has to be done
   * @return count of users wrt a particular role.
   */
  @GetMapping("/users/count")
  int getUsersCountByRole(@RequestParam("role") Role role);

}