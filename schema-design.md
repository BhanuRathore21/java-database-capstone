# Smart Clinic Management System — Database Schema Design

## Overview
This system uses a hybrid storage model:
- **MySQL (Relational / JPA):** Stores structured, transactional data (`admins`, `doctors`, `patients`, `appointments`) where foreign keys, ACID compliance, and strict uniqueness constraints prevent invalid states or double-bookings.
- **MongoDB (Document / Spring Data MongoDB):** Stores flexible, nested clinical records (`prescriptions`) that can hold variable medication lists, lab tests, and follow-up notes without rigid table alterations.

---

## MySQL Database Design

### 1. `admins`
Stores administrator accounts responsible for managing doctors and running usage reports.
- `admin_id` `BIGINT` PRIMARY KEY AUTO_INCREMENT — unique admin identifier
- `username` `VARCHAR(100)` NOT NULL UNIQUE — login handle
- `email` `VARCHAR(150)` NOT NULL UNIQUE — contact/recovery email
- `password_hash` `VARCHAR(255)` NOT NULL — securely hashed password
- `created_at` `TIMESTAMP` NOT NULL DEFAULT CURRENT_TIMESTAMP

### 2. `doctors`
Stores doctor profiles, specialties, and availability status.
- `doctor_id` `BIGINT` PRIMARY KEY AUTO_INCREMENT — unique doctor identifier
- `admin_id` `BIGINT` NULL — FK referencing `admins(admin_id)` (`ON DELETE SET NULL`) to track which admin onboarded the doctor
- `full_name` `VARCHAR(120)` NOT NULL
- `email` `VARCHAR(150)` NOT NULL UNIQUE
- `password_hash` `VARCHAR(255)` NOT NULL
- `specialty` `VARCHAR(100)` NOT NULL
- `phone` `VARCHAR(20)` NOT NULL
- `is_available` `BOOLEAN` NOT NULL DEFAULT TRUE
- `created_at` `TIMESTAMP` NOT NULL DEFAULT CURRENT_TIMESTAMP

### 3. `patients`
Stores registered patient accounts and contact details.
- `patient_id` `BIGINT` PRIMARY KEY AUTO_INCREMENT — unique patient identifier
- `full_name` `VARCHAR(120)` NOT NULL
- `email` `VARCHAR(150)` NOT NULL UNIQUE
- `password_hash` `VARCHAR(255)` NOT NULL
- `phone` `VARCHAR(20)` NOT NULL
- `date_of_birth` `DATE` NOT NULL
- `created_at` `TIMESTAMP` NOT NULL DEFAULT CURRENT_TIMESTAMP

### 4. `appointments`
Tracks 1-hour consultation bookings between patients and doctors.
- `appointment_id` `BIGINT` PRIMARY KEY AUTO_INCREMENT — unique booking identifier
- `patient_id` `BIGINT` NOT NULL — FK referencing `patients(patient_id)` (`ON DELETE RESTRICT`) to preserve visit history
- `doctor_id` `BIGINT` NOT NULL — FK referencing `doctors(doctor_id)` (`ON DELETE RESTRICT`)
- `appointment_start` `DATETIME` NOT NULL — start of the 1-hour slot
- `appointment_end` `DATETIME` NOT NULL — end of the 1-hour slot
- `status` `VARCHAR(20)` NOT NULL DEFAULT 'BOOKED' — allowed values: `BOOKED`, `COMPLETED`, `CANCELLED`
- `notes` `VARCHAR(500)` NULL
- `created_at` `TIMESTAMP` NOT NULL DEFAULT CURRENT_TIMESTAMP
- `UNIQUE (doctor_id, appointment_start)` — prevents double-booking the same doctor at the same start time

<!-- Design decision: Separating doctors, patients, and admins normalizes authentication data, while foreign keys in appointments guarantee every booking links to real users. Keeping password hashes solely in MySQL isolates sensitive credentials from clinical documents. -->

---

## MongoDB Collection Design

### Collection: `prescriptions`
Stores consultation prescriptions linked to MySQL via `appointmentId`, `patientId`, and `doctorId`. Using a document model lets each prescription include an arbitrary number of medications, lab tests, and follow-up instructions in a single read without multi-table joins.

```json
{
  "_id": "676f1c2a9b4e8d12a0011223",
  "appointmentId": 1042,
  "patientId": 501,
  "doctorId": 12,
  "diagnosis": "Acute pharyngitis",
  "issuedAt": "2026-12-28T10:30:00Z",
  "medications": [
    {
      "name": "Azithromycin",
      "dosage": "500mg",
      "frequency": "once daily",
      "durationDays": 3,
      "instructions": "After food"
    },
    {
      "name": "Paracetamol",
      "dosage": "500mg",
      "frequency": "as needed for fever",
      "durationDays": 3,
      "instructions": "Max 3 doses per day"
    }
  ],
  "labTests": ["CBC", "Throat swab"],
  "followUp": {
    "required": true,
    "recommendedAfterDays": 5,
    "notes": "Return earlier if fever persists"
  }
}