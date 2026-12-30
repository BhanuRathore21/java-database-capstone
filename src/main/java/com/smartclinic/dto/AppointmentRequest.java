package com.smartclinic.dto;

import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

public record AppointmentRequest(
    @NotNull Long doctorId,
    @NotNull Long patientId,
    @NotNull LocalDateTime appointmentTime,
    String notes
) {}