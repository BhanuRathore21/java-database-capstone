package com.smartclinic.controller;

import java.time.Instant;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/prescriptions")
@CrossOrigin(origins = "*")
public class PrescriptionController {

    private final AtomicLong idGenerator = new AtomicLong(1);
    private final Map<Long, Map<String, Object>> prescriptions = new ConcurrentHashMap<>();

    @GetMapping
    public ResponseEntity<List>> getAllPrescriptions() {
        return ResponseEntity.ok(new ArrayList<>(prescriptions.values()));
    }

    @GetMapping("/{id}")
    public ResponseEntity> getPrescriptionById(@PathVariable Long id) {
        Map<String, Object> record = prescriptions.get(id);
        if (record == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Prescription not found", "id", id));
        }
        return ResponseEntity.ok(record);
    }

    @GetMapping("/appointment/{appointmentId}")
    public ResponseEntity<List>> getByAppointment(@PathVariable Long appointmentId) {
        List> matches = prescriptions.values().stream()
                .filter(p -> appointmentId.equals(p.get("appointmentId")))
                .toList();
        return ResponseEntity.ok(matches);
    }

    @PostMapping
    public ResponseEntity> createPrescription(@RequestBody Map<String, Object> payload) {
        long id = idGenerator.getAndIncrement();
        Map<String, Object> record = new LinkedHashMap<>(payload);
        record.put("id", id);
        record.put("createdAt", Instant.now().toString());
        prescriptions.put(id, record);
        return ResponseEntity.status(HttpStatus.CREATED).body(record);
    }
}