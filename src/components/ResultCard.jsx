import React from 'react';
import { Copy } from 'lucide-react';
import UserCard from './UserCard';

const ResultCard = ({ title, subtitle, count, users, color, onCopyList, onCopyUser }) => {
  // Definimos los colores según el tipo
  const gradients = {
    indigo: 'linear-gradient(135deg, #6366f1 0%, #4338ca 100%)',
    purple: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
    green: 'linear-gradient(135deg, #10b981 0%, #047857 100%)'
  };

  return (
    <div className="result-container" style={{ 
      background: 'white', 
      borderRadius: '24px', 
      overflow: 'hidden', 
      boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
      display: 'flex',
      flexDirection: 'column',
      height: '600px' // Altura fija para que los 3 cuadros midan igual
    }}>
      {/* Cabecera con Degradado */}
      <div style={{ 
        background: gradients[color], 
        padding: '20px 25px', 
        color: 'white', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center' 
      }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 800 }}>{title}</h3>
          <span style={{ fontSize: '10px', opacity: 0.8, textTransform: 'uppercase', fontWeight: 600 }}>{subtitle}</span>
        </div>
        <div style={{ fontSize: '32px', fontWeight: 900 }}>{count}</div>
      </div>

      {/* Botón de Copiar Lista completa */}
      <div style={{ padding: '15px' }}>
        <button 
          onClick={() => onCopyList(users)}
          className="btn-copy-all"
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '12px',
            border: 'none',
            background: '#f1f5f9',
            color: '#475569',
            fontWeight: 700,
            fontSize: '13px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          <Copy size={16} /> Copiar lista completa
        </button>
      </div>

      {/* Lista de Usuarios con Scroll */}
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        padding: '0 15px 15px 15px'
      }}>
        {users.length > 0 ? (
          users.map((u, i) => (
            <UserCard key={i} user={u} color={color} onCopy={onCopyUser} />
          ))
        ) : (
          <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '14px', marginTop: '20px' }}>No hay resultados</p>
        )}
      </div>
    </div>
  );
};

export default ResultCard;