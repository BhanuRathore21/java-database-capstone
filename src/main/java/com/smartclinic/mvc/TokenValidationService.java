package com.smartclinic.mvc;

import org.springframework.stereotype.Service;

@Service
public class TokenValidationService {

    public boolean isValidTokenForRole(String token, String expectedRole) {
        if (token == null || token.isBlank() || expectedRole == null) {
            return false;
        }
        // Replace with real JWT signature, expiration, and role-claim verification
        return false;
    }
}