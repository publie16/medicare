import React, { useState, useEffect } from 'react';
import axios from 'axios';

function DoctorDetailsPage({ doctorId, onNavigate }) {
  const [doctor, setDoctor] = useState(null);
  const [consultationModes, setConsultationModes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingForm, setBookingForm] = useState({
    date: '',
    time: '',
    mode: 'video'
  });
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    fetchDoctorDetails();
    fetchConsultationModes();
  }, [doctorId]);

  const fetchDoctorDetails = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/doctors/${doctorId}`);
      setDoctor(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching doctor details:', error);
      setLoading(false);
    }
  };

  const fetchConsultationModes = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/consultation-modes');
      setConsultationModes(response.data);
    } catch (error) {
      console.error('Error fetching consultation modes:', error);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!bookingForm.date || !bookingForm.time) {
      alert('Please select date and time');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/consultations/book', {
        doctorId: doctorId,
        date: bookingForm.date,
        time: bookingForm.time,
        mode: bookingForm.mode
      });

      setBookingSuccess(true);
      setTimeout(() => {
        onNavigate('consultations');
      }, 2000);
    } catch (error) {
      console.error('Error booking consultation:', error);
      alert('Failed to book consultation. Please try again.');
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div>Loading doctor details...</div>;
  }

  if (!doctor) {
    return <div className="alert alert-danger">Doctor not found</div>;
  }

  return (
    <div className="page">
      <button 
        className="btn btn-secondary" 
        style={{ marginBottom: '20px' }}
        onClick={() => onNavigate('find-doctors')}
      >
        ← Back to Doctors
      </button>

      <div className="grid grid-2" style={{ marginBottom: '30px', alignItems: 'start' }}>
        {/* DOCTOR INFO */}
        <div className="card">
          <div style={{ fontSize: '80px', textAlign: 'center', marginBottom: '20px' }}>
            {doctor.image || '👨‍⚕️'}
          </div>

          <h1 className="card-title" style={{ fontSize: '28px', textAlign: 'center' }}>
            {doctor.name}
          </h1>

          <p style={{ textAlign: 'center', color: '#0066cc', fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>
            {doctor.specialty}
          </p>

          <div style={{ borderBottom: '2px solid #e6f0ff', paddingBottom: '15px', marginBottom: '15px' }}>
            <p className="card-text"><strong>📜 Qualification:</strong></p>
            <p style={{ fontSize: '15px', color: '#666', marginLeft: '20px' }}>{doctor.qualification}</p>
          </div>

          <p className="card-text"><strong>👨‍💼 Experience:</strong> {doctor.experience} years</p>

          <p className="card-text">
            <span className="card-rating">⭐ {doctor.rating}</span> • {doctor.reviews} verified reviews
          </p>

          <div style={{ background: '#d4edda', padding: '12px', borderRadius: '6px', textAlign: 'center', marginBottom: '15px' }}>
            <p style={{ margin: '0', color: '#155724', fontWeight: '600' }}>✓ Verified & Trusted Doctor</p>
          </div>

          <div style={{ background: '#e6f0ff', padding: '15px', borderRadius: '6px', textAlign: 'center' }}>
            <p style={{ margin: '0', fontSize: '12px', color: '#666', marginBottom: '8px' }}>Consultation Fee</p>
            <p style={{ margin: '0', fontSize: '28px', fontWeight: '700', color: '#0066cc' }}>
              ₹{doctor.consultationFee}
            </p>
          </div>
        </div>

        {/* BOOKING FORM */}
        <div className="card">
          <h2 style={{ fontSize: '24px', color: '#0066cc', marginBottom: '20px', fontWeight: '700' }}>
            📅 Book Your Consultation
          </h2>

          {bookingSuccess && (
            <div className="alert alert-success">
              ✅ Consultation booked successfully! Redirecting to your consultations...
            </div>
          )}

          <form onSubmit={handleBooking}>
            <div className="form-group">
              <label htmlFor="consult-date">📆 Select Date</label>
              <input
                id="consult-date"
                type="date"
                value={bookingForm.date}
                onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="consult-time">⏰ Select Time</label>
              <select
                id="consult-time"
                value={bookingForm.time}
                onChange={(e) => setBookingForm({...bookingForm, time: e.target.value})}
                required
              >
                <option value="">-- Select Time --</option>
                {doctor.availableTimes.map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label style={{ marginBottom: '15px' }}>💬 Consultation Mode</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', padding: '12px', border: '2px solid #e6e6e6', borderRadius: '6px', transition: 'all 0.3s' }}>
                  <input
                    type="radio"
                    name="mode"
                    value="video"
                    checked={bookingForm.mode === 'video'}
                    onChange={(e) => setBookingForm({...bookingForm, mode: e.target.value})}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <span>
                    <strong>🎥 Video Conference</strong>
                    <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#666' }}>Face-to-face consultation</p>
                  </span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', padding: '12px', border: '2px solid #e6e6e6', borderRadius: '6px', transition: 'all 0.3s' }}>
                  <input
                    type="radio"
                    name="mode"
                    value="voice"
                    checked={bookingForm.mode === 'voice'}
                    onChange={(e) => setBookingForm({...bookingForm, mode: e.target.value})}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <span>
                    <strong>☎️ Voice Call</strong>
                    <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#666' }}>Phone consultation</p>
                  </span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', padding: '12px', border: '2px solid #e6e6e6', borderRadius: '6px', transition: 'all 0.3s' }}>
                  <input
                    type="radio"
                    name="mode"
                    value="chat"
                    checked={bookingForm.mode === 'chat'}
                    onChange={(e) => setBookingForm({...bookingForm, mode: e.target.value})}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <span>
                    <strong>💬 Text Chat</strong>
                    <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#666' }}>Text-based consultation</p>
                  </span>
                </label>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '20px' }}>
              ✓ Confirm Booking
            </button>
          </form>
        </div>
      </div>

      {/* DOCTOR REVIEWS & EXPERTISE */}
      <div className="card">
        <h2 style={{ fontSize: '24px', color: '#0066cc', marginBottom: '20px', fontWeight: '700' }}>
          ⭐ Patient Reviews & Expertise
        </h2>

        <div className="grid grid-2">
          <div style={{ background: '#e6f0ff', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
            <p style={{ margin: '0', fontSize: '32px', fontWeight: '700', color: '#0066cc' }}>
              {doctor.rating}
            </p>
            <p style={{ margin: '5px 0 0 0', color: '#666' }}>Rating</p>
          </div>

          <div style={{ background: '#e6f0ff', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
            <p style={{ margin: '0', fontSize: '32px', fontWeight: '700', color: '#0066cc' }}>
              {doctor.reviews}
            </p>
            <p style={{ margin: '5px 0 0 0', color: '#666' }}>Verified Reviews</p>
          </div>
        </div>

        <div style={{ marginTop: '20px', padding: '20px', background: '#f9f9f9', borderRadius: '8px', borderLeft: '5px solid #0066cc' }}>
          <h3 style={{ color: '#0066cc', marginBottom: '12px' }}>Expert In:</h3>
          <ul style={{ margin: '0', paddingLeft: '20px', color: '#666' }}>
            <li>General consultations for {doctor.specialty}</li>
            <li>Diagnosis and treatment planning</li>
            <li>Preventive health advice</li>
            <li>Post-treatment follow-ups</li>
            <li>Available for both acute and chronic conditions</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default DoctorDetailsPage;
