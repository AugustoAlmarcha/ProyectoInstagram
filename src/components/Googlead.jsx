import React from 'react';
import { Layout } from 'lucide-react';

const GoogleAd = ({ label }) => (
  <div className="ad-box">
    <div style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '5px' }}>Publicidad</div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
      <Layout size={16} /> {label}
    </div>
  </div>
);

export default GoogleAd;