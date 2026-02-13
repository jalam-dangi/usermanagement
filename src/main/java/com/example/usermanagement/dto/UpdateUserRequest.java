package com.example.usermanagement.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class UpdateUserRequest {
    @Size(min = 2, max = 50)
    private String name;

    @Email(message = "Email should be valid")
    private String email;

    private String phoneNumber;
}
