package com.smartclinic.mvc;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@Controller
public class DashboardController {

    private final TokenValidationService tokenValidationService;

    public DashboardController(TokenValidationService tokenValidationService) {
        this.tokenValidationService = tokenValidationService;
    }

    @GetMapping("/adminDashboard/{token}")
    public String adminDashboard(@PathVariable String token, Model model) {
        if (!tokenValidationService.isValidTokenForRole(token, "ADMIN")) {
            return "redirect:/";
        }
        model.addAttribute("token", token);
        model.addAttribute("role", "ADMIN");
        return "admin/adminDashboard";
    }

    @GetMapping("/doctorDashboard/{token}")
    public String doctorDashboard(@PathVariable String token, Model model) {
        if (!tokenValidationService.isValidTokenForRole(token, "DOCTOR")) {
            return "redirect:/";
        }
        model.addAttribute("token", token);
        model.addAttribute("role", "DOCTOR");
        return "doctor/doctorDashboard";
    }
}