package com.example.doctorbooking.service;

import com.example.doctorbooking.exception.BadRequestException;
import com.example.doctorbooking.model.Appointment;
import com.example.doctorbooking.model.Doctor;
import com.example.doctorbooking.repository.AppointmentRepository;
import com.example.doctorbooking.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    public Appointment bookAppointment(Appointment appointment) {
        // Validation: Patient Name required
        if (appointment.getPatientName() == null || appointment.getPatientName().trim().isEmpty()) {
            throw new BadRequestException("Patient name is required");
        }

        // Validation: Doctor ID required
        if (appointment.getDoctorId() == null) {
            throw new BadRequestException("Doctor ID is required");
        }

        // Validation: Doctor should exist
        Doctor doctor = doctorRepository.findById(appointment.getDoctorId())
                .orElseThrow(() -> new BadRequestException("Doctor with ID " + appointment.getDoctorId() + " does not exist"));

        // Validation: Appointment date required
        if (appointment.getAppointmentDate() == null) {
            throw new BadRequestException("Appointment date is required");
        }

        // Validation: Date should not be in past
        if (appointment.getAppointmentDate().isBefore(LocalDate.now())) {
            throw new BadRequestException("Appointment date cannot be in the past");
        }

        return appointmentRepository.save(appointment);
    }
}
