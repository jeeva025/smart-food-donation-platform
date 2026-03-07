package com.fooddonation.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class PickupRequest {
    private Long donationId;
    private LocalDateTime pickupTime;
}