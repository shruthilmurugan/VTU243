package com.example.doctorbooking.service;

import com.example.doctorbooking.model.Doctor;
import com.example.doctorbooking.model.Names;
import com.example.doctorbooking.repository.DoctorRepository;
import com.example.doctorbooking.repository.NamesRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DoctorService {

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private NamesRepository namesRepository;

    @PostConstruct
    public void seedDoctors() {
        if (doctorRepository.count() == 0) {
            saveDoctor(new Doctor(null, "Dr. Ram Kumar", "Cardiology", 8, 800));
            saveDoctor(new Doctor(null, "Dr. Sarah Jenkins", "Dermatology", 10, 1000));
            saveDoctor(new Doctor(null, "Dr. Priya Sharma", "Pediatrics", 5, 600));
            saveDoctor(new Doctor(null, "Dr. Manoj Patel", "Orthopedics", 12, 900));
            saveDoctor(new Doctor(null, "Dr. Amit Verma", "Cardiology", 15, 1200));
        }
    }

    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    public List<Doctor> searchDoctorsBySpecialization(String specialization) {
        return doctorRepository.findBySpecializationContainingIgnoreCase(specialization);
    }

    public Doctor getDoctorById(Long id) {
        return doctorRepository.findById(id).orElse(null);
    }

    public Doctor saveDoctor(Doctor doctor) {
        Doctor savedDoctor = doctorRepository.save(doctor);
        
        // Also save to helper table 'names'
        try {
            Names namesRecord = new Names();
            namesRecord.setName(doctor.getName());
            namesRepository.save(namesRecord);
        } catch (Exception e) {
            // Keep going even if helper table fails
            System.err.println("Could not save to names table: " + e.getMessage());
        }
        
        return savedDoctor;
    }
}
