import React, { useState, useMemo, useEffect } from 'react';
import { UserPlus, Users, Zap, Search, ShieldCheck, Repeat, Moon, Sun, ArrowUp } from 'lucide-react';

import StatCard from '../components/StatCard';
import UserCard from '../components/UserCard';
import GoogleAd from '../components/Googlead';
import ResultCard from '../components/ResultCard';
import { parseUsernames } from '../utils/parser';

const translations = {
  es: {
    toolBadge: "Analizador 100% Seguro y Privado",
    subtitle: "Compara tus listas sin compartir tu contraseña ni datos de acceso.",
    following: "Lista de Seguidos (Following)",
    followers: "Lista de Seguidores (Followers)",
    statMutuall: "Mutuos",
    listMutuall: "Seguidores Mutuos",
    placeholderA: "Pega aquí la lista de personas que sigues...",
    placeholderB: "Pega aquí la lista de personas que te siguen...",
    btnAnalyze: "Analizar Listas ahora",
    statFollowing: "Siguiendo",
    statFollowers: "Seguidores",
    statNoFollow: "No te siguen",
    statFans: "Fans",
    searchPlaceholder: "Filtrar por nombre de usuario...",
    listNoFollow: "No te siguen de vuelta",
    listFans: "Seguidores que no sigues tú",
    copyToast: "copiado al portapapeles",
    alertEmpty: "Por favor, pega ambas listas para realizar el análisis."
  },
  en: {
    toolBadge: "100% Secure & Private Analyzer",
    subtitle: "Compare your lists without sharing your password or login data.",
    following: "Following List",
    followers: "Followers List",
    statMutuall: "Mutuals",
    listMutuall: "Mutual Followers",
    placeholderA: "Paste your following list here...",
    placeholderB: "Paste your followers list here...",
    btnAnalyze: "Analyze Lists now",
    statFollowing: "Following",
    statFollowers: "Followers",
    statNoFollow: "Not following back",
    statFans: "Fans",
    searchPlaceholder: "Filter by username...",
    listNoFollow: "Users who don't follow you back",
    listFans: "Followers you don't follow",
    copyToast: "copied to clipboard",
    alertEmpty: "Please paste both lists to start the analysis."
  }
};

export default function Home() {
  const [lang, setLang] = useState('es');
  const [darkMode, setDarkMode] = useState(false);
  const t = translations[lang];

  const [followingRaw, setFollowingRaw] = useState('');
  const [followersRaw, setFollowersRaw] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState({ 
    noFollowBack: [], 
    fans: [], 
    mutuals: [],
    followingTotal: 0, 
    followersTotal: 0, 
    hasAnalyzed: false 
  });
  const [toast, setToast] = useState({ show: false, msg: '' });

  // Cambiar el body class para el modo oscuro
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const handleAnalyze = () => {
    const following = parseUsernames(followingRaw);
    const followers = parseUsernames(followersRaw);
    
    if (following.length === 0 && followers.length === 0) {
      alert(t.alertEmpty);
      return;
    }

    setResults({
      noFollowBack: following.filter(u => !followers.includes(u)),
      fans: followers.filter(u => !following.includes(u)),
      mutuals: following.filter(u => followers.includes(u)),
      followingTotal: following.length,
      followersTotal: followers.length,
      hasAnalyzed: true
    });

    // Mejora 1: Scroll automático suave
    setTimeout(() => {
      window.scrollTo({ top: 600, behavior: 'smooth' });
    }, 100);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setToast({ show: true, msg: `@${text} ${t.copyToast}` });
    setTimeout(() => setToast({ show: false, msg: '' }), 2000);
  };

  const filteredNoFollow = useMemo(() => 
    results.noFollowBack.filter(u => u.toLowerCase().includes(searchQuery.toLowerCase())),
    [results.noFollowBack, searchQuery]
  );

  const filteredFans = useMemo(() => 
    results.fans.filter(u => u.toLowerCase().includes(searchQuery.toLowerCase())),
    [results.fans, searchQuery]
  );

  const filteredMutuals = useMemo(() => 
    results.mutuals.filter(u => u.toLowerCase().includes(searchQuery.toLowerCase())),
    [results.mutuals, searchQuery]
  );

  return (
    <div className={`container ${darkMode ? 'dark' : ''}`}>
      <header className="header" style={{ position: 'relative', paddingTop: '40px' }}>
        
        {/* Selector de Idioma y Modo Oscuro */}
        <div style={{ position: 'absolute', top: '0', right: '0', display: 'flex', gap: '15px', alignItems: 'center' }}>
          <button 
            onClick={() => setDarkMode(!darkMode)} 
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: darkMode ? '#facc15' : '#64748b' }}
          >
            {darkMode ? <Sun size={24} /> : <Moon size={24} />}
          </button>
          
          <div className="lang-switcher" style={{ position: 'static' }}>
            <button onClick={() => setLang('es')} className={`lang-btn ${lang === 'es' ? 'active' : ''}`}>
              <img src="https://flagcdn.com/es.svg" width="24" alt="ES" style={{ borderRadius: '4px' }} />
            </button>
            <button onClick={() => setLang('en')} className={`lang-btn ${lang === 'en' ? 'active' : ''}`}>
              <img src="https://flagcdn.com/us.svg" width="24" alt="EN" style={{ borderRadius: '4px' }} />
            </button>
          </div>
        </div>

        <div className="badge"><ShieldCheck size={14} /> {t.toolBadge}</div>
        <h1 className="title">Insta<span className="gradient-text">Compare</span></h1>
        <p style={{color: '#94a3b8', fontSize: '18px'}}>{t.subtitle}</p>
      </header>

      <div className="grid-inputs">
        <div className="card">
          <div className="card-title" style={{fontWeight:700, marginBottom: '15px', display: 'flex', justifyContent: 'space-between'}}>
            <span><UserPlus size={18} color="#6366f1"/> {t.following}</span>
            {/* Mejora 2: Check de carga */}
            {followingRaw.length > 5 && <span style={{color: '#10b981', fontSize: '10px'}}>✅ OK</span>}
          </div>
          <textarea value={followingRaw} onChange={(e) => setFollowingRaw(e.target.value)} placeholder={t.placeholderA} />
        </div>
        <div className="card">
          <div className="card-title" style={{fontWeight:700, marginBottom: '15px', display: 'flex', justifyContent: 'space-between'}}>
            <span><Users size={18} color="#a855f7"/> {t.followers}</span>
            {/* Mejora 2: Check de carga */}
            {followersRaw.length > 5 && <span style={{color: '#10b981', fontSize: '10px'}}>✅ OK</span>}
          </div>
          <textarea value={followersRaw} onChange={(e) => setFollowersRaw(e.target.value)} placeholder={t.placeholderB} />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button onClick={handleAnalyze} className="btn-analyze">
          <Zap size={20} fill="#facc15" color="#facc15" /> {t.btnAnalyze}
        </button>
      </div>

      {results.hasAnalyzed && (
        <div style={{ marginTop: '50px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '15px', marginBottom: '30px' }}>
            <StatCard label={t.statFollowing} value={results.followingTotal} />
            <StatCard label={t.statFollowers} value={results.followersTotal} />
            <StatCard label={t.statNoFollow} value={results.noFollowBack.length} isAlert={true} />
            <StatCard label={t.statFans} value={results.fans.length} />
            <StatCard label={t.statMutuall} value={results.mutuals.length} />
          </div>

          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 20px', marginBottom: '30px' }}>
            <Search size={18} color="#94a3b8" />
            <input 
              type="text" 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)} 
              placeholder={t.searchPlaceholder} 
              style={{ background: 'none', border: 'none', outline: 'none', width: '100%', color: 'inherit' }} 
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '25px' }}>
            <ResultCard 
              title={t.listNoFollow}
              subtitle="Unilaterales"
              count={results.noFollowBack.length}
              users={filteredNoFollow}
              color="indigo"
              onCopyList={(list) => copyToClipboard(list.join('\n'))}
              onCopyUser={copyToClipboard}
            />
            <ResultCard 
              title={t.listFans}
              subtitle="Fans"
              count={results.fans.length}
              users={filteredFans}
              color="purple"
              onCopyList={(list) => copyToClipboard(list.join('\n'))}
              onCopyUser={copyToClipboard}
            />
            <ResultCard 
              title={t.listMutuall}
              subtitle="Mutuals"
              count={results.mutuals.length}
              users={filteredMutuals}
              color="green"
              onCopyList={(list) => copyToClipboard(list.join('\n'))}
              onCopyUser={copyToClipboard}
            />
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', marginTop: '80px', marginBottom: '40px', justifyContent: 'center' }}>
        <GoogleAd label="Banner 1" />
        <GoogleAd label="Banner 2" />
      </div>

      <footer style={{ textAlign: 'center', padding: '20px 0' }}>
        <p style={{ color: '#94a3b8', fontSize: '12px' }}>© 2026 • InstaCompare • All rights reserved</p>
      </footer>

      {/* Mejora 3: Botón volver arriba */}
      {results.hasAnalyzed && (
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ position: 'fixed', bottom: '30px', right: '30px', backgroundColor: '#0f172a', color: 'white', border: 'none', borderRadius: '50%', width: '50px', height: '50px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
        >
          <ArrowUp size={20} />
        </button>
      )}

      {toast.show && (
        <div style={{ position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)', background: '#0f172a', color: 'white', padding: '12px 24px', borderRadius: '12px', zIndex: 100 }}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}