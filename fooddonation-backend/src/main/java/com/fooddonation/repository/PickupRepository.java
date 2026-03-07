package com.fooddonation.repository;

import com.fooddonation.entity.Pickup;
import com.fooddonation.entity.enums.PickupStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PickupRepository extends JpaRepository<Pickup, Long> {
    List<Pickup> findByNgoIdOrderByCreatedAtDesc(Long ngoId);
    List<Pickup> findByDonationRestaurantIdOrderByCreatedAtDesc(Long restaurantId);
    long countByStatus(PickupStatus status);
    Optional<Pickup> findByDonationId(Long donationId);
}