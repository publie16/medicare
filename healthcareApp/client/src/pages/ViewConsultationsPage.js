import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ViewConsultationsPage({ onNavigate }) {
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchConsultations();
  }, []);

  const fetchConsultations = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/user/consultations');
      setConsultations(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching consultations:', error);
      setLoading(false);
    }
  };

  const getModeIcon = (mode) => {
    switch(mode) {
      case 'video': return '🎥';
      case 'voice': return '☎️';
      case 'chat': return '💬';
      default: return '📞';
    }
  };

  const getModeLabel = (mode) => {
    switch(mode) {
      case 'video': return 'Video Conference';
      case 'voice': return 'Voice Call';
      case 'chat': return 'Text Chat';
      default: return 'Consultation';
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">📅 My Upcoming Consultations</h1>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          Loading your consultations...
        </div>
      ) : consultations.length === 0 ? (
        <div style={{ background: '#ffffff', padding: '40px', borderRadius: '10px', textAlign: 'center', border: '2px solid #0066cc' }}>
          <p style={{ fontSize: '18px', color: '#666', marginBottom: '20px' }}>
            📭 You don't have any upcoming consultations yet.
          </p>
          <button 
            className="btn btn-primary"
            onClick={() => onNavigate('find-doctors')}
          >
            Find a Doctor & Book Now
          </button>
        </div>
      ) : (
        <>
          <p style={{ textAlign: 'center', color: '#0066cc', fontSize: '16px', fontWeight: '600', marginBottom: '30px' }}>
            ✓ You have {consultations.length} upcoming consultation(s)
          </p>

          <div className="grid grid-2">
            {consultations.map(consultation => (
              <div key={consultation.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '15px' }}>
                  <div>
                    <h3 className="card-title" style={{ margin: '0' }}>{consultation.doctorName}</h3>
                    <p style={{ margin: '5px 0 0 0', color: '#0066cc', fontSize: '14px', fontWeight: '600' }}>
                      {consultation.specialty}
                    </p>
                  </div>
                  <div style={{ background: '#d4edda', padding: '8px 12px', borderRadius: '6px', textAlign: 'center' }}>
                    <p style={{ margin: '0', fontSize: '12px', fontWeight: '600', color: '#155724' }}>
                      ✓ CONFIRMED
                    </p>
                  </div>
                </div>

                <div style={{ borderBottom: '2px solid #e6f0ff', paddingBottom: '15px', marginBottom: '15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <span style={{ fontSize: '18px' }}>📆</span>
                    <span style={{ fontSize: '16px', fontWeight: '600' }}>{consultation.date}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '18px' }}>⏰</span>
                    <span style={{ fontSize: '16px', fontWeight: '600' }}>{consultation.time}</span>
                  </div>
                </div>

                <div style={{ background: '#e6f0ff', padding: '15px', borderRadius: '8px', marginBottom: '15px', textAlign: 'center' }}>
                  <p style={{ margin: '0', fontSize: '12px', color: '#666', marginBottom: '6px' }}>Consultation Mode</p>
                  <p style={{ margin: '0', fontSize: '18px', fontWeight: '700' }}>
                    {getModeIcon(consultation.mode)} {getModeLabel(consultation.mode)}
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <button className="btn btn-primary" style={{ fontSize: '14px' }}>
                    {getModeIcon(consultation.mode)} Join Now
                  </button>
                  <button className="btn btn-secondary" style={{ fontSize: '14px' }}>
                    ⁝ More Options
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '40px', background: '#e6f0ff', padding: '25px', borderRadius: '10px', border: '2px solid #0066cc' }}>
            <h2 style={{ fontSize: '20px', color: '#0066cc', marginBottom: '15px', fontWeight: '700' }}>
              💡 Consultation Tips
            </h2>
            <ul style={{ margin: '0', paddingLeft: '20px', lineHeight: '1.8' }}>
              <li>Join 5 minutes before your appointed time</li>
              <li>Ensure your device has a working camera/microphone for video/voice calls</li>
              <li>Prepare a list of your symptoms or concerns beforehand</li>
              <li>Keep your prescription history handy</li>
              <li>In case of emergency, call our helpline immediately</li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

export default ViewConsultationsPage;
