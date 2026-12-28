USE cms;

DELIMITER //

-- 1. Daily appointment report grouped by doctor
CREATE PROCEDURE GetDailyAppointmentReportByDoctor(IN report_date DATE)
BEGIN
    SELECT
        d.doctor_id,
        d.full_name AS doctor_name,
        d.specialty,
        COUNT(a.appointment_id) AS total_appointments,
        SUM(CASE WHEN a.status = 1 THEN 1 ELSE 0 END) AS completed_count,
        SUM(CASE WHEN a.status = 2 THEN 1 ELSE 0 END) AS cancelled_count
    FROM doctors d
    LEFT JOIN appointments a
        ON a.doctor_id = d.doctor_id
       AND DATE(a.appointment_time) = report_date
    GROUP BY d.doctor_id, d.full_name, d.specialty
    ORDER BY total_appointments DESC, d.full_name ASC;
END //

-- 2. Doctor who saw the most patients in a specific month
CREATE PROCEDURE GetDoctorWithMostPatientsByMonth(
    IN report_year INT,
    IN report_month INT
)
BEGIN
    SELECT
        d.doctor_id,
        d.full_name AS doctor_name,
        d.specialty,
        COUNT(DISTINCT a.patient_id) AS unique_patients,
        COUNT(a.appointment_id) AS total_appointments
    FROM appointments a
    JOIN doctors d ON d.doctor_id = a.doctor_id
    WHERE YEAR(a.appointment_time) = report_year
      AND MONTH(a.appointment_time) = report_month
      AND a.status IN (0, 1)
    GROUP BY d.doctor_id, d.full_name, d.specialty
    ORDER BY unique_patients DESC, total_appointments DESC
    LIMIT 1;
END //

-- 3. Doctor who saw the most patients in a given year
CREATE PROCEDURE GetDoctorWithMostPatientsByYear(IN report_year INT)
BEGIN
    SELECT
        d.doctor_id,
        d.full_name AS doctor_name,
        d.specialty,
        COUNT(DISTINCT a.patient_id) AS unique_patients,
        COUNT(a.appointment_id) AS total_appointments
    FROM appointments a
    JOIN doctors d ON d.doctor_id = a.doctor_id
    WHERE YEAR(a.appointment_time) = report_year
      AND a.status IN (0, 1)
    GROUP BY d.doctor_id, d.full_name, d.specialty
    ORDER BY unique_patients DESC, total_appointments DESC
    LIMIT 1;
END //

DELIMITER ;