package com.smartclinic.repository;

import com.smartclinic.model.Doctor;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    Optional<Doctor> findByEmail(String email);

    List<Doctor> findBySpecialtyIgnoreCase(String specialty);

    List<Doctor> findByFullNameContainingIgnoreCase(String fullName);

    @Query("""
            SELECT DISTINCT d FROM Doctor d
            JOIN d.availableTimes slot
            WHERE LOWER(d.specialty) = LOWER(:specialty)
              AND slot = :slot
            """)
    List<Doctor> findBySpecialtyAndAvailableTime(
            @Param("specialty") String specialty,
            @Param("slot") String slot
    );
}