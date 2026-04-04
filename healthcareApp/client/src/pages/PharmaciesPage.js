import React, { useState, useEffect } from 'react';
import axios from 'axios';

function PharmaciesPage({ onNavigate }) {
  const [pharmacies, setPharmacies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('distance');

  useEffect(() => {
    fetchPharmacies();
  }, []);

  const fetchPharmacies = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/pharmacies');
      setPharmacies(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching pharmacies:', error);
      setLoading(false);
    }
  };

  const sortedPharmacies = [...pharmacies].sort((a, b) => {
    if (sortBy === 'distance') return a.distance - b.distance;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price') return a.commonMeds[0].price - b.commonMeds[0].price;
    return 0;
  });

  return (
    <div className="page">
      <h1 className="page-title">🏪 Pharmacies Near You</h1>

      {/* SORT FILTER */}
      <div className="search-container">
        <h2 style={{ fontSize: '20px', marginBottom: '15px', color: '#0066cc', fontWeight: '700' }}>
          📍 Filter Pharmacies
        </h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button 
            className={`btn ${sortBy === 'distance' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSortBy('distance')}
          >
            📍 Nearest First
          </button>
          <button 
            className={`btn ${sortBy === 'rating' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSortBy('rating')}
          >
            ⭐ Top Rated
          </button>
          <button 
            className={`btn ${sortBy === 'price' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSortBy('price')}
          >
            💰 Most Affordable
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          Loading nearby pharmacies...
        </div>
      ) : (
        <>
          <p style={{ textAlign: 'center', color: '#0066cc', fontSize: '16px', fontWeight: '600', marginBottom: '30px' }}>
            Found {pharmacies.length} pharmacy/pharmacies near you
          </p>

          <div className="grid grid-2">
            {sortedPharmacies.map(pharmacy => (
              <div key={pharmacy.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '15px' }}>
                  <div>
                    <h3 className="card-title" style={{ margin: '0' }}>{pharmacy.name}</h3>
                    <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '14px' }}>
                      📍 {pharmacy.distance} km away
                    </p>
                  </div>
                  <div style={{ background: '#ffc107', padding: '8px 12px', borderRadius: '6px', textAlign: 'center', fontSize: '14px', fontWeight: '600' }}>
                    ⭐ {pharmacy.rating}
                  </div>
                </div>

                <p className="card-text" style={{ color: '#666', fontSize: '14px', marginBottom: '15px' }}>
                  📮 {pharmacy.address}
                </p>

                <div style={{ borderBottom: '2px solid #e6f0ff', paddingBottom: '15px', marginBottom: '15px' }}>
                  <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#0066cc', marginBottom: '10px' }}>
                    Common Medicines & Prices:
                  </h4>
                  <table style={{ width: '100%', fontSize: '14px' }}>
                    <tbody>
                      {pharmacy.commonMeds.map((med, idx) => (
                        <tr key={idx} style={{ borderBottom: idx < pharmacy.commonMeds.length - 1 ? '1px solid #e6f0ff' : 'none' }}>
                          <td style={{ paddingBottom: '8px', paddingTop: '8px' }}>
                            {med.name}
                          </td>
                          <td style={{ paddingBottom: '8px', paddingTop: '8px', textAlign: 'right', fontWeight: '700', color: '#0066cc' }}>
                            ₹{med.price}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <button className="btn btn-primary" style={{ fontSize: '13px' }}>
                    📞 Call
                  </button>
                  <button className="btn btn-secondary" style={{ fontSize: '13px' }}>
                    🗺️ Direction
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* INFO SECTION */}
          <div style={{ marginTop: '40px', background: '#e6f0ff', padding: '25px', borderRadius: '10px', border: '2px solid #0066cc' }}>
            <h2 style={{ fontSize: '20px', color: '#0066cc', marginBottom: '15px', fontWeight: '700' }}>
              💡 Pharmacy Information
            </h2>
            <ul style={{ margin: '0', paddingLeft: '20px', lineHeight: '1.8' }}>
              <li>All listed pharmacies are verified and regulated</li>
              <li>Prices shown are approximate and may vary slightly</li>
              <li>You can visit the pharmacy or call to confirm medicine availability</li>
              <li>Most pharmacies offer home delivery services</li>
              <li>Always keep your valid prescription handy for regulated medications</li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

export default PharmaciesPage;
