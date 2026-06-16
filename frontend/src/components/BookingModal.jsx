import React, { useState } from 'react';
import { bookAppointment } from '../services/api';

const BookingModal = ({ doctor, onClose, onBookingSuccess }) => {
  const [patientName, setPatientName] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Get tomorrow's date formatted as YYYY-MM-DD for min date attribute
  const todayStr = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Local validation
    if (!patientName.trim()) {
      setError('Patient name is required');
      return;
    }
    if (!appointmentDate) {
      setError('Appointment date is required');
      return;
    }

    const selectedDate = new Date(appointmentDate);
    const today = new Date();
    // Reset hours for accurate date-only comparison
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      setError('Appointment date cannot be in the past');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        patientName: patientName.trim(),
        doctorId: doctor.id,
        appointmentDate: appointmentDate
      };
      const response = await bookAppointment(payload);
      setSuccess(`Appointment booked successfully for ${response.patientName}!`);
      
      // Clear form
      setPatientName('');
      setAppointmentDate('');
      
      // Notify parent after a short delay to refresh history
      setTimeout(() => {
        onBookingSuccess();
        onClose();
      }, 1500);
    } catch (err) {
      setError(err.message || 'Failed to book appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        
        <h3 className="modal-title">Book Appointment</h3>
        <p className="modal-subtitle">with {doctor.name} ({doctor.specialization})</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="patientName">Patient Name</label>
            <input
              type="text"
              id="patientName"
              className="form-control"
              placeholder="Enter patient full name"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="appointmentDate">Appointment Date</label>
            <input
              type="date"
              id="appointmentDate"
              className="form-control"
              value={appointmentDate}
              min={todayStr}
              onChange={(e) => setAppointmentDate(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          {error && (
            <div className="alert alert-error">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              {error}
            </div>
          )}

          {success && (
            <div className="alert alert-success">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              {success}
            </div>
          )}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Processing...' : 'Confirm Appointment'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
