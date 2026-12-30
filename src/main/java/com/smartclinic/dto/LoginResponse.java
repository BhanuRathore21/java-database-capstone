package com.smartclinic.dto;

public record LoginResponse(
    String token,
    String role,
    String email,
    String name
) {}