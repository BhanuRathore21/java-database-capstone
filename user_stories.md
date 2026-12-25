cd java-database-capstone
cat << 'EOF' > user_stories.md
# Patient Appointment Portal — User Stories

## Admin User Stories
- **Manage User Access:** As an admin, I want to create, update, and deactivate doctor and patient accounts so that only authorized users can access the portal.
- **Manage Clinic & Specialties:** As an admin, I want to add or update departments, clinic rooms, and specialties so that patients can book accurate appointments.
- **Oversee Appointment Operations:** As an admin, I want to view system-wide appointment statuses and reassign bookings during cancellations so that clinic schedules stay balanced.

## Patient User Stories
- **Book Appointments:** As a patient, I want to search doctors by specialty and pick an open time slot so that I can schedule a visit without calling the clinic.
- **Manage Bookings:** As a patient, I want to view, reschedule, or cancel my upcoming appointments so that my care fits my schedule.
- **Access Visit Details:** As a patient, I want to view my appointment history and prescriptions so that I can follow my treatment plan.

## Doctor User Stories
- **Manage Availability:** As a doctor, I want to set my working hours, consultation durations, and blocked dates so that patients only book when I am available.
- **Review Daily Schedule:** As a doctor, I want to view my upcoming patient list and visit notes so that I can prepare for each consultation.
- **Update Visit Outcomes:** As a doctor, I want to mark appointments as completed and record prescriptions or follow-ups so that patient records stay current.
EOF