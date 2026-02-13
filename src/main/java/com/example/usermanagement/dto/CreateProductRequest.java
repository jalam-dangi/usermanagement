package com.example.usermanagement.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class CreateProductRequest {
    @NotBlank(message = "Name is required")
    @Size(max = 255)
    private String name;

    private String description;

    @Size(max = 500)
    private String imageUrl;
}
