cat << 'EOF' > user_stories.md
# User Story Template

**Title:**
_As a [user role], I want [feature/goal], so that [reason]_

**Acceptance Criteria:**
1. [Criteria 1]
2. [Criteria 2]
3. [Criteria 3]

**Priority:** [High/Medium/Low]
**Story Points:** [Estimated Effort in Points]
**Notes:**
- [Additional information or edge cases]

---

# Smart Clinic Management System — User Stories

## Admin User Stories
1. **Admin Login:** As an admin, I want to log into the portal with my username and password to manage the platform securely.
2. **Admin Logout:** As an admin, I want to log out of the portal to protect system access.
3. **Add Doctor:** As an admin, I want to add doctors to the portal.
4. **Delete Doctor Profile:** As an admin, I want to delete a doctor's profile from the portal.
5. **Monthly Appointment Report:** As an admin, I want to run a stored procedure in MySQL CLI to get the number of appointments per month and track usage statistics.

## Patient User Stories
1. **Browse Doctors:** As a patient, I want to view a list of doctors without logging in to explore options before registering.
2. **Patient Sign Up:** As a patient, I want to sign up using my email and password to book appointments.
3. **Patient Login:** As a patient, I want to log into the portal to manage my bookings.
4. **Patient Logout:** As a patient, I want to log out of the portal to secure my account.
5. **Book Appointment:** As a patient, I want to log in and book an hour-long appointment to consult with a doctor.
6. **View Upcoming Appointments:** As a patient, I want to view my upcoming appointments so that I can prepare accordingly.

## Doctor User Stories
1. **Doctor Login:** As a doctor, I want to log into the portal to manage my appointments.
2. **Doctor Logout:** As a doctor, I want to log out of the portal to protect my data.
3. **View Appointment Calendar:** As a doctor, I want to view my appointment calendar to stay organized.
4. **Mark Unavailability:** As a doctor, I want to mark my unavailability to inform patients only of the available slots.
5. **Update Profile:** As a doctor, I want to update my profile with specialization and contact information so that patients have up-to-date information.
6. **View Patient Details:** As a doctor, I want to view the patient details for upcoming appointments so that I can be prepared.
EOF