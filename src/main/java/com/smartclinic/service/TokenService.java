package com.smartclinic.service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import javax.crypto.SecretKey;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class TokenService {

    private final SecretKey key;
    private final long expirationMs;

    public TokenService(
        @Value("${app.jwt.secret:change-this-dev-secret-key-at-least-32-chars}") String secret,
        @Value("${app.jwt.expiration-ms:86400000}") long expirationMs
    ) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.expirationMs = expirationMs;
    }

    public String generateToken(String subject, String role) {
        Date now = new Date();
        return Jwts.builder()
            .subject(subject)
            .claim("role", role)
            .issuedAt(now)
            .expiration(new Date(now.getTime() + expirationMs))
            .signWith(key)
            .compact();
    }

    public Claims parseClaims(String token) {
        return Jwts.parser()
            .verifyWith(key)
            .build()
            .parseSignedClaims(token)
            .getPayload();
    }

    public boolean isValidForRole(String token, String expectedRole) {
        if (token == null || token.isBlank()) return false;
        try {
            Claims claims = parseClaims(token);
            String role = claims.get("role", String.class);
            return expectedRole.equalsIgnoreCase(role);
        } catch (JwtException | IllegalArgumentException ex) {
            return false;
        }
    }
}