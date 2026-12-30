package com.smartclinic.controller;

import com.smartclinic.service.TokenService;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final TokenService tokenService;

    public AuthController(TokenService tokenService) {
        this.tokenService = tokenService;
    }

    @PostMapping("/login")
    public ResponseEntity> login(@RequestBody LoginRequest request) {
        if (request == null || request.email() == null || request.email().isBlank()
                || request.password() == null || request.password().isBlank()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", "Email and password are required"));
        }

        String role = (request.role() == null || request.role().isBlank())
                ? "PATIENT"
                : request.role().trim().toUpperCase();

        // Replace with DB/BCrypt verification against admins/doctors/patients if needed
        String token = tokenService.generateToken(request.email().trim(), role);

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("token", token);
        body.put("tokenType", "Bearer");
        body.put("email", request.email().trim());
        body.put("role", role);
        return ResponseEntity.ok(body);
    }

    public record LoginRequest(
            @Email @NotBlank String email,
            @NotBlank String password,
            String role
    ) {}
}