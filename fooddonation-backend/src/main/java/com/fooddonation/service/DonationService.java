package com.fooddonation.service;

import com.fooddonation.dto.DonationRequest;
import com.fooddonation.dto.DonationResponse;
import com.fooddonation.entity.Donation;
import com.fooddonation.entity.User;
import com.fooddonation.entity.enums.DonationStatus;
import com.fooddonation.repository.DonationRepository;
import com.fooddonation.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DonationService {

    private final DonationRepository donationRepository;
    private final UserRepository userRepository;

    // Utility method to get the currently authenticated user
    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public DonationResponse createDonation(DonationRequest request) {
        User restaurant = getCurrentUser();

        Donation donation = Donation.builder()
                .restaurant(restaurant)
                .foodName(request.getFoodName())
                .quantity(request.getQuantity())
                .description(request.getDescription())
                .expiryTime(request.getExpiryTime())
                .imageUrl(request.getImageUrl())
                .status(DonationStatus.AVAILABLE)
                .build();

        Donation savedDonation = donationRepository.save(donation);
        return mapToResponse(savedDonation);
    }

    public List<DonationResponse> getAllAvailableDonations() {
        return donationRepository.findByStatusOrderByCreatedAtDesc(DonationStatus.AVAILABLE)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<DonationResponse> getNearbyDonations(double radiusKm) {
        User ngo = getCurrentUser();
        if (ngo.getLatitude() == null || ngo.getLongitude() == null) {
            throw new RuntimeException("NGO location is not set.");
        }

        return donationRepository.findNearbyAvailableDonations(ngo.getLatitude(), ngo.getLongitude(), radiusKm)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public DonationResponse acceptDonation(Long donationId) {
        Donation donation = donationRepository.findById(donationId)
                .orElseThrow(() -> new RuntimeException("Donation not found"));

        if (donation.getStatus() != DonationStatus.AVAILABLE) {
            throw new RuntimeException("This donation is no longer available");
        }

        donation.setStatus(DonationStatus.ACCEPTED);
        Donation updatedDonation = donationRepository.save(donation);

        // Note: We will trigger pickup creation here in Step 5

        return mapToResponse(updatedDonation);
    }

    public List<DonationResponse> getMyDonations() {
        User restaurant = getCurrentUser();
        return donationRepository.findByRestaurantIdOrderByCreatedAtDesc(restaurant.getId())
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    private DonationResponse mapToResponse(Donation donation) {
        return DonationResponse.builder()
                .id(donation.getId())
                .restaurantName(donation.getRestaurant().getName())
                .restaurantAddress(donation.getRestaurant().getAddress())
                .foodName(donation.getFoodName())
                .quantity(donation.getQuantity())
                .description(donation.getDescription())
                .expiryTime(donation.getExpiryTime())
                .status(donation.getStatus())
                .imageUrl(donation.getImageUrl())
                .createdAt(donation.getCreatedAt())
                .build();
    }
}