package com.example.usermanagement.dto;

import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class UpdateProductRequest {
    @Size(max = 255)
    private String name;

    private String description;

    @Size(max = 500)
    private String imageUrl;
}
