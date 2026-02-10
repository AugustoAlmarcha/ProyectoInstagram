import React from 'react';

const StatCard = ({ label, value, isAlert }) => (
  <div className="card" style={{ textAlign: 'center', padding: '20px' }}>
    <div style={{ fontSize: '10px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>{label}</div>
    <p style={{ fontSize: '24px', fontWeight: 900, margin: '5px 0 0 0', color: isAlert ? '#ef4444' : '#1e293b' }}>
      {value}
    </p>
  </div>
);

export default StatCard;