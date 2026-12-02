package com.example.demo.dto;

import java.util.UUID;

public record BrandDto(
        UUID id,
        String name,
        String logoUrl
)
{

}
