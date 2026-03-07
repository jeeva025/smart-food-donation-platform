package com.fooddonation.repository;

import com.fooddonation.entity.Donation;
import com.fooddonation.entity.enums.DonationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;

public interface DonationRepository extends JpaRepository<Donation, Long> {

    List<Donation> findByStatusOrderByCreatedAtDesc(DonationStatus status);

    List<Donation> findByRestaurantIdOrderByCreatedAtDesc(Long restaurantId);

    // Calculates distance in kilometers using the Haversine formula
    @Query(value = "SELECT d.* FROM donations d " +
            "JOIN users u ON d.restaurant_id = u.id " +
            "WHERE d.status = 'AVAILABLE' " +
            "AND (6371 * acos(cos(radians(:lat)) * cos(radians(u.latitude)) " +
            "* cos(radians(u.longitude) - radians(:lng)) + " +
            "sin(radians(:lat)) * sin(radians(u.latitude)))) <= :radius " +
            "ORDER BY d.created_at DESC",
            nativeQuery = true)
    List<Donation> findNearbyAvailableDonations(
            @Param("lat") BigDecimal lat,
            @Param("lng") BigDecimal lng,
            @Param("radius") double radiusKm);
}