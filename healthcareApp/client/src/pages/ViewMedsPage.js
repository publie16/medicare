import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ViewMedsPage({ onNavigate }) {
  const [medications, setMedications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMedications();
  }, []);

  const fetchMedications = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/user/medications');
      setMedications(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching medications:', error);
      setLoading(false);
    }
  };

  const isOngoing = (endDate) => !endDate;

  const getDaysRemaining = (endDate) => {
    if (!endDate) return '∞';
    const today = new Date();
    const end = new Date(endDate);
    const diff = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 'Expired';
  };

  return (
    <div className="page">
      <h1 className="page-title">💊 My Medications</h1>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          Loading your medications...
        </div>
      ) : medications.length === 0 ? (
        <div style={{ background: '#ffffff', padding: '40px', borderRadius: '10px', textAlign: 'center', border: '2px solid #0066cc' }}>
          <p style={{ fontSize: '18px', color: '#666', marginBottom: '20px' }}>
            📭 No active medications. Stay healthy!
          </p>
          <button 
            className="btn btn-primary"
            onClick={() => onNavigate('find-doctors')}
          >
            Consult a Doctor
          </button>
        </div>
      ) : (
        <>
          <p style={{ textAlign: 'center', color: '#0066cc', fontSize: '16px', fontWeight: '600', marginBottom: '30px' }}>
            ✓ You are currently on {medications.length} medication(s)
          </p>

          <div className="grid grid-2">
            {medications.map((med, index) => (
              <div key={med.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <div style={{ fontSize: '32px', marginBottom: '10px' }}>💊</div>
                    <h3 className="card-title">{med.name}</h3>
                  </div>
                  <div style={{
                    background: isOngoing(med.endDate) ? '#28a745' : '#ffc107',
                    color: isOngoing(med.endDate) ? 'white' : '#333',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    textAlign: 'center',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {isOngoing(med.endDate) ? '🔄 ONGOING' : '⏳ LIMITED'}
                  </div>
                </div>

                <div style={{ borderBottom: '2px solid #e6f0ff', paddingBottom: '15px', marginBottom: '15px' }}>
                  <p className="card-text" style={{ margin: '0', fontSize: '14px' }}>
                    <strong>📋 Dosage:</strong> {med.dosage}
                  </p>
                </div>

                <p className="card-text" style={{ fontSize: '13px' }}>
                  <strong>📅 Started:</strong> {new Date(med.startDate).toLocaleDateString('en-IN')}
                </p>

                {med.endDate && (
                  <p className="card-text" style={{ fontSize: '13px' }}>
                    <strong>📅 Ends:</strong> {new Date(med.endDate).toLocaleDateString('en-IN')}
                  </p>
                )}

                <div style={{ background: '#e6f0ff', padding: '12px', borderRadius: '8px', marginBottom: '15px', textAlign: 'center' }}>
                  <p style={{ margin: '0', fontSize: '12px', color: '#666' }}>Days Remaining</p>
                  <p style={{ margin: '5px 0 0 0', fontSize: '20px', fontWeight: '700', color: '#0066cc' }}>
                    {getDaysRemaining(med.endDate)}
                  </p>
                </div>

                <p className="card-text" style={{ fontSize: '13px', color: '#666' }}>
                  <strong>👨‍⚕️ Prescribed by:</strong> {med.prescribedBy}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '15px' }}>
                  <button className="btn btn-primary" style={{ fontSize: '14px' }}>
                    View Details
                  </button>
                  <button 
                    className="btn btn-secondary" 
                    onClick={() => onNavigate('pharmacies')}
                    style={{ fontSize: '14px' }}
                  >
                    Buy Medicine
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* MEDICATION REMINDERS */}
          <div style={{ marginTop: '40px', background: '#e6f0ff', padding: '25px', borderRadius: '10px', border: '2px solid #0066cc' }}>
            <h2 style={{ fontSize: '20px', color: '#0066cc', marginBottom: '15px', fontWeight: '700' }}>
              ⏰ Important Medication Reminders
            </h2>
            <ul style={{ margin: '0', paddingLeft: '20px', lineHeight: '1.8' }}>
              <li>Take medications at the same time every day for maximum effectiveness</li>
              <li>Do not skip doses without consulting your doctor</li>
              <li>Store medications in a cool, dry place away from sunlight</li>
              <li>Keep a medication diary to track if you took your dose</li>
              <li>Report any side effects to your doctor immediately</li>
              <li>Never share your prescription medications with others</li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

export default ViewMedsPage;
