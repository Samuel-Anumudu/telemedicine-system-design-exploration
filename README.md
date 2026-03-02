# Thealthy Platform Architecture

## Overview
Thealthy is a national telemedicine platform designed as a scalable, event-driven microservices architecture. This visualization demonstrates the flow of data and control across five distinct layers, ensuring security, modularity, and high availability.

## Architecture Layers

### 1. UI Layer (Blue)
**Entry Points**: This layer handles all user interactions.
- **Patient Web App**: The primary interface for patients to book appointments.
- **Clinician Workstation**: A dedicated dashboard for doctors.
- **USSD Interface**: Ensures accessibility for users with feature phones.
- **Admin Console**: For system management and analytics.

### 2. Facade Layer (Purple)
**Security & Routing**: The **API Gateway** acts as the single entry point for all traffic.
- It handles **Authentication** (checking who you are).
- It performs **Rate Limiting** (preventing overload).
- It routes requests to the appropriate backend service, hiding the complexity of the system from the outside world.

### 3. Domain Layer (Green)
**Business Logic**: These services handle core healthcare functionalities.
- **Patient Service**: Manages user profiles.
- **Consultation Service**: Orchestrates video calls and records.
- **Scheduling Service**: Handles doctor availability.
- **Prescription Service**: Manages e-prescriptions.
- *Key Design Principle*: These services are decoupled and do not share databases, ensuring that a failure in one doesn't cascade to others.

### 4. Service Layer (Orange)
**Shared Utilities**: These are specialized workers used by multiple domain services.
- **AI Inference**: Provides real-time diagnosis support.
- **Notification Service**: Sends SMS/Email alerts asynchronously.
- **Payment Service**: Processes transactions.
- **FHIR Federation**: Ensures interoperability with external health systems.

### 5. Foundation Layer (Slate)
**Infrastructure**: The bedrock of the platform.
- **PostgreSQL**: Reliable storage for transactional data (e.g., appointments).
- **MongoDB**: Flexible storage for logs and audit trails.
- **Redis**: High-speed caching to reduce database load.
- **Kafka**: An event bus that allows services to communicate asynchronously (e.g., "Appointment Booked" event triggers "Send Email" action without blocking).
- **Kubernetes**: Orchestrates the containers for scalability.

## Key Data Flows (Scenarios)

1.  **Patient Booking**:
    *   *Flow*: Web App → API Gateway → Scheduling → PostgreSQL (Save) & Notification (Alert) → Kafka.
    *   *Why*: Demonstrates how we handle transactional integrity while asynchronously notifying the user.

2.  **Teleconsultation**:
    *   *Flow*: Workstation → API Gateway → Consultation → AI Inference → Redis.
    *   *Why*: Shows a high-performance, real-time path where AI assists the doctor with low latency.

3.  **Emergency Alert**:
    *   *Flow*: USSD → API Gateway → Patient Service → Notification → Kafka.
    *   *Why*: Highlights accessibility and critical alert propagation.
