package com.fooddonation.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class StatsResponse {
    private long totalDonations;
    private long successfulPickups;
    private long totalRestaurants;
    private long totalNGOs;
}