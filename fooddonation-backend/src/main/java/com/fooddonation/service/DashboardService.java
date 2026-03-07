package com.fooddonation.service;

import com.fooddonation.dto.PickupRequest;
import com.fooddonation.dto.StatsResponse;
import com.fooddonation.entity.Donation;
import com.fooddonation.entity.Pickup;
import com.fooddonation.entity.User;
import com.fooddonation.entity.enums.DonationStatus;
import com.fooddonation.entity.enums.PickupStatus;
import com.fooddonation.entity.enums.Role;
import com.fooddonation.repository.DonationRepository;
import com.fooddonation.repository.PickupRepository;
import com.fooddonation.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final PickupRepository pickupRepository;
    private final DonationRepository donationRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Transactional
    public String schedulePickup(PickupRequest request) {
        User ngo = getCurrentUser();

        Donation donation = donationRepository.findById(request.getDonationId())
                .orElseThrow(() -> new RuntimeException("Donation not found"));

        // Ensure the donation was actually accepted before scheduling
        if (donation.getStatus() != DonationStatus.ACCEPTED) {
            throw new RuntimeException("Donation must be ACCEPTED before scheduling a pickup");
        }

        // Create the pickup record
        Pickup pickup = Pickup.builder()
                .donation(donation)
                .ngo(ngo)
                .pickupTime(request.getPickupTime())
                .status(PickupStatus.CONFIRMED)
                .build();

        pickupRepository.save(pickup);

        // Update the donation status to reflect it's now scheduled
        donation.setStatus(DonationStatus.SCHEDULED);
        donationRepository.save(donation);

        return "Pickup scheduled successfully for " + request.getPickupTime();
    }

    @Transactional
    public String completePickup(Long pickupId) {
        Pickup pickup = pickupRepository.findById(pickupId)
                .orElseThrow(() -> new RuntimeException("Pickup not found"));

        pickup.setStatus(PickupStatus.COMPLETED);
        pickupRepository.save(pickup);

        Donation donation = pickup.getDonation();
        donation.setStatus(DonationStatus.COMPLETED);
        donationRepository.save(donation);

        return "Pickup and Donation marked as COMPLETED.";
    }

    public StatsResponse getPlatformStats() {
        return StatsResponse.builder()
                .totalDonations(donationRepository.count())
                .successfulPickups(pickupRepository.countByStatus(PickupStatus.COMPLETED))
                .totalRestaurants(userRepository.countByRole(Role.RESTAURANT))
                .totalNGOs(userRepository.countByRole(Role.NGO))
                .build();
    }

    // THE MISSING METHOD IS HERE
    public java.util.List<Pickup> getMyPickups() {
        User ngo = getCurrentUser();
        return pickupRepository.findByNgoIdOrderByCreatedAtDesc(ngo.getId());
    }
}