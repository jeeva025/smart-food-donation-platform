package com.fooddonation.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class DonationRequest {
    private String foodName;
    private String quantity;
    private String description;
    private LocalDateTime expiryTime;
    private String imageUrl;
}
