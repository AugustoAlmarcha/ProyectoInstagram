import React from 'react';
import { Copy, ExternalLink } from 'lucide-react';

const UserCard = ({ user, color, onCopy }) => {
  const username = typeof user === 'string' ? user : (user?.username || '');
  if (!username) return null;

  return (
    <div className="user-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div className="avatar" style={{ background: color === 'indigo' ? '#6366f1' : '#a855f7' }}>
          {username.charAt(0).toUpperCase()}
        </div>
        <div>
          <div style={{ fontWeight: 700 }}>@{username}</div>
          <a href={`https://instagram.com/${username}`} target="_blank" rel="noreferrer" 
             style={{ fontSize: '10px', color: '#94a3b8', textDecoration: 'none', fontWeight: 800 }}>
             VER PERFIL
          </a>
        </div>
      </div>
      <button onClick={() => onCopy(username)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#cbd5e1' }}>
        <Copy size={18} />
      </button>
    </div>
  );
};

export default UserCard;