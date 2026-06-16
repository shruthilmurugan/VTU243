# Doctor Appointment Booking System

A full-stack healthcare application that allows users to search and filter doctors, book appointments, and view booking history in real-time. Features a sleek, modern responsive React frontend (with dark mode support) and a Spring Boot backend connected to a MySQL database.

## Tech Stack
* **Frontend**: React (Vite, Premium Vanilla CSS)
* **Backend**: Spring Boot 3.2.4 (Java 17+, JPA, Maven)
* **Database**: MySQL

---

## Setup

### Prerequisites
1. **Java**: JDK 17 or higher installed (compatible with Java 25).
2. **Node.js**: Node.js v18+ and npm.
3. **MySQL**: Local MySQL server running.
   - Credentials configured in `backend/src/main/resources/application.properties`:
     - Username: `root`
     - Password: `cse@123`
     - Database: `name` (will be auto-created if it doesn't exist)

---

### Backend Setup & Run

Navigate to the `backend` folder and run the application using the Maven wrapper:

```bash
cd backend
./mvnw.cmd spring-boot:run
```

The backend server will start on `http://localhost:8080`.

---

### Frontend Setup & Run

Navigate to the `frontend` folder, install dependencies, and start the development server:

```bash
cd frontend
npm install
npm start
```

The frontend application will start on `http://localhost:5173` (or `http://localhost:5174` if port 5173 is occupied).

---

## APIs

### 1. Get All Doctors / Search Doctors
Returns a list of all specialists, or filters them by specialization if the query parameter is provided.
* **Endpoint**: `GET /api/doctors`
* **Query Parameters**: `specialization` (optional, e.g. `Cardiology`)
* **Response**:
```json
[
  {
    "id": 1,
    "name": "Dr. Ram Kumar",
    "specialization": "Cardiology",
    "experience": 8,
    "consultationFee": 800
  }
]
```

### 2. Add Doctor
Adds a new doctor to the database and registers their name in the names directory.
* **Endpoint**: `POST /api/doctors`
* **Request Body**:
```json
{
  "name": "Dr. Ram Kumar",
  "specialization": "Cardiology",
  "experience": 8,
  "consultationFee": 800
}
```

### 3. Book Appointment
Saves a new appointment. Includes validation ensuring that the patient name is present, the doctor exists, and the date is in the present/future.
* **Endpoint**: `POST /api/appointments`
* **Request Body**:
```json
{
  "patientName": "Manoj",
  "doctorId": 1,
  "appointmentDate": "2026-06-20"
}
```

### 4. Get All Appointments
Returns a history of all booked appointments.
* **Endpoint**: `GET /api/appointments`
```json
[
  {
    "id": 1,
    "patientName": "Manoj",
    "doctorId": 1,
    "appointmentDate": "2026-06-20"
  }
]
```
