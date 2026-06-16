import React from 'react';

const DoctorCard = ({ doctor, onBookClick }) => {
  return (
    <div className="doctor-card">
      <div className="doc-info">
        <span className="doc-specialty">{doctor.specialization}</span>
        <h3 className="doc-name">{doctor.name}</h3>
        <div className="doc-meta">
          <div className="doc-meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
            </svg>
            <span>{doctor.experience} Years Experience</span>
          </div>
        </div>
        <div className="doc-fee">
          ₹{doctor.consultationFee}
          <span>/ consultation</span>
        </div>
      </div>
      
      <button className="book-btn" onClick={() => onBookClick(doctor)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        Book Appointment
      </button>
    </div>
  );
};

export default DoctorCard;
