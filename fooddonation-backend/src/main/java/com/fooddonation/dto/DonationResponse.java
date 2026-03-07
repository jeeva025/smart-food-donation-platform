package com.fooddonation.dto;

import com.fooddonation.entity.enums.DonationStatus;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class DonationResponse {
    private Long id;
    private String restaurantName;
    private String restaurantAddress;
    private String foodName;
    private String quantity;
    private String description;
    private LocalDateTime expiryTime;
    private DonationStatus status;
    private String imageUrl;
    private LocalDateTime createdAt;
}