cat << 'EOF' > schema-architecture.md
# Smart Clinic Management System — Architecture Design

## Section 1: Architecture summary
This Spring Boot application uses both MVC and REST controllers. Thymeleaf templates are used for the Admin and Doctor dashboards (AdminDashboard, DoctorDashboard), while REST APIs serve the remaining modules (Appointments, PatientDashboard, PatientRecord). The application interacts with two databases—MySQL (for patient, doctor, appointment, and admin data) and MongoDB (for prescriptions and flexible document records). All controllers route requests through a common service layer, which delegates to the appropriate repositories. MySQL uses JPA entities (@Entity) while MongoDB uses document models (@Document), and models are rendered in Thymeleaf for MVC flows or serialized to JSON DTOs/models for REST flows.

## Section 2: Numbered flow of data and control
1. Users access server-rendered dashboards (AdminDashboard, DoctorDashboard) or REST modules (Appointments, PatientDashboard, PatientRecord) over HTTP/JSON.
2. Requests are routed to the matching Thymeleaf MVC controller (returning .html views) or REST controller (returning JSON).
3. Controllers delegate business rules, validation, and workflow coordination to the common Service Layer.
4. The Service Layer calls the appropriate repository interface—MySQL Repositories (Spring Data JPA) or MongoDB Repository (Spring Data MongoDB).
5. Repositories interact with the underlying database engines: MySQL for structured relational tables and MongoDB for nested document collections.
6. Database rows and documents are bound to Java model classes using JPA @Entity models for MySQL and @Document models for MongoDB.
7. In MVC flows, bound models populate Thymeleaf templates for the browser; in REST flows, models or DTOs are serialized to JSON in the HTTP response.
EOF