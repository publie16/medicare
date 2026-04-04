import React, { useState, useEffect } from 'react';
import axios from 'axios';

function FindDoctorsPage({ onNavigate }) {
  const [doctors, setDoctors] = useState([]);
  const [specialties, setSpecialties] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [searchName, setSearchName] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [searchDate, setSearchDate] = useState('');
  const [searchTime, setSearchTime] = useState('');
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    fetchDoctors();
    fetchSpecialties();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/doctors');
      setDoctors(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching doctors:', error);
      setLoading(false);
    }
  };

  const fetchSpecialties = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/specialties');
      setSpecialties(response.data);
    } catch (error) {
      console.error('Error fetching specialties:', error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const params = new URLSearchParams();
      if (searchName) params.append('search', searchName);
      if (selectedSpecialty) params.append('specialty', selectedSpecialty);
      if (isUrgent) params.append('urgency', 'urgent');

      const response = await axios.get(`http://localhost:5000/api/search?${params}`);
      setDoctors(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error searching doctors:', error);
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSearchName('');
    setSelectedSpecialty('');
    setSearchDate('');
    setSearchTime('');
    setIsUrgent(false);
    fetchDoctors();
  };

  return (
    <div className="page">
      <h1 className="page-title">Find Your Doctor</h1>

      {/* SEARCH & FILTER SECTION */}
      <div className="search-container">
        <h2 style={{ fontSize: '22px', marginBottom: '20px', color: '#0066cc', fontWeight: '700' }}>
          Search and Filter Doctors
        </h2>
        
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-row">
            <div className="form-group">
              <label htmlFor="doctorName">📝 Doctor Name</label>
              <input
                id="doctorName"
                type="text"
                placeholder="Enter doctor's name"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="specialty">🏥 Specialty (Medical Field)</label>
              <select
                id="specialty"
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
              >
                <option value="">-- Select Specialty --</option>
                {specialties.map(spec => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="date">📆 Preferred Date</label>
              <input
                id="date"
                type="date"
                value={searchDate}
                onChange={(e) => setSearchDate(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="time">⏰ Preferred Time</label>
              <select
                id="time"
                value={searchTime}
                onChange={(e) => setSearchTime(e.target.value)}
              >
                <option value="">-- Any Time --</option>
                <option value="09:00">09:00 AM</option>
                <option value="10:00">10:00 AM</option>
                <option value="11:00">11:00 AM</option>
                <option value="14:00">02:00 PM</option>
                <option value="15:00">03:00 PM</option>
                <option value="16:00">04:00 PM</option>
                <option value="17:00">05:00 PM</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
            <label style={{ margin: '0', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={isUrgent}
                onChange={(e) => setIsUrgent(e.target.checked)}
                style={{ width: '20px', height: '20px', cursor: 'pointer' }}
              />
              <span style={{ fontWeight: '600' }}>🚨 Urgent/Emergency (High Priority)</span>
            </label>
          </div>

          <div style={{ display: 'flex', gap: '15px', marginTop: '20px', flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn-primary">
              🔍 Search Doctors
            </button>
            <button type="button" onClick={handleReset} className="btn btn-secondary">
              🔄 Reset Filters
            </button>
          </div>
        </form>
      </div>

      {/* RESULTS SECTION */}
      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          Loading doctors...
        </div>
      ) : doctors.length === 0 ? (
        <div className="alert alert-info">
          No doctors found matching your criteria. Please try different filters.
        </div>
      ) : (
        <>
          <p style={{ textAlign: 'center', color: '#0066cc', fontSize: '18px', fontWeight: '600', marginBottom: '30px' }}>
            Found {doctors.length} doctors
          </p>
          
          <div className="grid grid-3">
            {doctors.map(doctor => (
              <div key={doctor.id} className="card doctor-card">
                <div className="image" style={{ fontSize: '50px' }}>
                  {doctor.image || '👨‍⚕️'}
                </div>

                <h3 className="card-title">{doctor.name}</h3>

                <div style={{ borderBottom: '2px solid #e6f0ff', paddingBottom: '12px', marginBottom: '12px' }}>
                  <p className="card-text" style={{ color: '#0066cc', fontWeight: '600', margin: '0' }}>
                    {doctor.specialty}
                  </p>
                </div>

                <p className="card-text">
                  <strong>Experience:</strong> {doctor.experience} years
                </p>

                <p className="card-text">
                  <strong>Qualification:</strong> {doctor.qualification}
                </p>

                <p className="card-text">
                  <span className="card-rating">⭐ {doctor.rating}</span> ({doctor.reviews} verified reviews)
                </p>

                <p className="card-text" style={{ color: '#28a745', fontWeight: '600' }}>
                  ✓ Verified Doctor
                </p>

                <div style={{ background: '#e6f0ff', padding: '12px', borderRadius: '6px', marginBottom: '15px', textAlign: 'center' }}>
                  <p style={{ margin: '0', fontWeight: '700', color: '#0066cc', fontSize: '18px' }}>
                    ₹{doctor.consultationFee}
                  </p>
                  <p style={{ margin: '2px 0 0 0', fontSize: '13px', color: '#666' }}>per consultation</p>
                </div>

                <button 
                  className="btn btn-primary" 
                  style={{ width: '100%' }}
                  onClick={() => onNavigate('doctor-details', doctor.id)}
                >
                  View Details & Book
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default FindDoctorsPage;
