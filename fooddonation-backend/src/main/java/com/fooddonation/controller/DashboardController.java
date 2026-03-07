package com.fooddonation.controller;

import com.fooddonation.dto.PickupRequest;
import com.fooddonation.dto.StatsResponse;
import com.fooddonation.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/dashboard")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DashboardController {

    private final DashboardService dashboardService;

    @PostMapping("/pickup/schedule")
    @PreAuthorize("hasRole('NGO')")
    public ResponseEntity<String> schedulePickup(@RequestBody PickupRequest request) {
        return ResponseEntity.ok(dashboardService.schedulePickup(request));
    }

    @PutMapping("/pickup/{id}/complete")
    @PreAuthorize("hasAnyRole('NGO', 'RESTAURANT')")
    public ResponseEntity<String> completePickup(@PathVariable Long id) {
        return ResponseEntity.ok(dashboardService.completePickup(id));
    }

    @GetMapping("/stats")
    public ResponseEntity<StatsResponse> getPlatformStats() {
        return ResponseEntity.ok(dashboardService.getPlatformStats());
    }

    // THIS IS WHERE IT BELONGS!
    @GetMapping("/pickups/me")
    @PreAuthorize("hasRole('NGO')")
    public ResponseEntity<java.util.List<com.fooddonation.entity.Pickup>> getMyPickups() {
        return ResponseEntity.ok(dashboardService.getMyPickups());
    }
}