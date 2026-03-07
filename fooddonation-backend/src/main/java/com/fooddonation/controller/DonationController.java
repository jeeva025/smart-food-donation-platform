package com.fooddonation.controller;

import com.fooddonation.dto.DonationRequest;
import com.fooddonation.dto.DonationResponse;
import com.fooddonation.service.DonationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/donations")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DonationController {

    private final DonationService donationService;

    @PostMapping
    @PreAuthorize("hasRole('RESTAURANT')")
    public ResponseEntity<DonationResponse> createDonation(@RequestBody DonationRequest request) {
        return ResponseEntity.ok(donationService.createDonation(request));
    }

    @GetMapping
    public ResponseEntity<List<DonationResponse>> getAvailableDonations() {
        return ResponseEntity.ok(donationService.getAllAvailableDonations());
    }

    @GetMapping("/nearby")
    @PreAuthorize("hasRole('NGO')")
    public ResponseEntity<List<DonationResponse>> getNearbyDonations(
            @RequestParam(defaultValue = "10.0") double radiusKm) {
        return ResponseEntity.ok(donationService.getNearbyDonations(radiusKm));
    }

    @GetMapping("/me")
    @PreAuthorize("hasRole('RESTAURANT')")
    public ResponseEntity<List<DonationResponse>> getMyDonations() {
        return ResponseEntity.ok(donationService.getMyDonations());
    }

    @PostMapping("/{id}/accept")
    @PreAuthorize("hasRole('NGO')")
    public ResponseEntity<DonationResponse> acceptDonation(@PathVariable Long id) {
        return ResponseEntity.ok(donationService.acceptDonation(id));
    }
}