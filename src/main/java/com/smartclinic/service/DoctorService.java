package com.smartclinic.service;

import com.smartclinic.model.Doctor;
import com.smartclinic.repository.DoctorRepository;
import jakarta.persistence.EntityNotFoundException;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class DoctorService {

    private final DoctorRepository doctorRepository;

    public DoctorService(DoctorRepository doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    public Doctor getDoctorById(Long id) {
        return doctorRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Doctor not found with id: " + id));
    }

    public List<Doctor> findBySpecialty(String specialty) {
        return doctorRepository.findBySpecialtyIgnoreCase(specialty);
    }

    public List<Doctor> searchByName(String name) {
        return doctorRepository.findByFullNameContainingIgnoreCase(name);
    }

    public List<Doctor> findBySpecialtyAndTime(String specialty, String time) {
        List<Doctor> matches = doctorRepository.findBySpecialtyAndAvailableTime(specialty, time);
        if (!matches.isEmpty()) {
            return matches;
        }
        // Fallback if availableTimes is stored with seconds/AM-PM or checked in memory
        return doctorRepository.findBySpecialtyIgnoreCase(specialty).stream()
                .filter(d -> d.getAvailableTimes() != null && d.getAvailableTimes().contains(time))
                .toList();
    }

    @Transactional
    public Doctor createDoctor(Doctor doctor) {
        doctor.setId(null);
        return doctorRepository.save(doctor);
    }

    @Transactional
    public Doctor updateDoctor(Long id, Doctor updated) {
        Doctor existing = getDoctorById(id);
        existing.setFullName(updated.getFullName());
        existing.setEmail(updated.getEmail());
        existing.setPhone(updated.getPhone());
        existing.setSpecialty(updated.getSpecialty());
        if (updated.getPasswordHash() != null && !updated.getPasswordHash().isBlank()) {
            existing.setPasswordHash(updated.getPasswordHash());
        }
        if (updated.getAvailableTimes() != null) {
            existing.setAvailableTimes(updated.getAvailableTimes());
        }
        return doctorRepository.save(existing);
    }

    @Transactional
    public void deleteDoctor(Long id) {
        Doctor existing = getDoctorById(id);
        doctorRepository.delete(existing);
    }
}