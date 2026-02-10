/**
 * Procesa el texto crudo pegado de Instagram.
 * Extrae solo nombres de usuario válidos ignorando títulos de la interfaz.
 */
export const parseUsernames = (text) => {
  if (!text) return [];
  const lines = text.split('\n');
  const users = new Set();
  
  // Palabras prohibidas que Instagram suele incluir en el copiado
  const forbiddenWords = [
    'seguidores', 
    'seguidos', 
    'perfiles cuyo contenido eliges ver',
    'ver más',
    'sugerencias para ti'
  ];

  lines.forEach(line => {
    const clean = line.trim();
    const cleanLower = clean.toLowerCase();

    // 1. Filtramos líneas vacías
    if (!clean) return;

    // 2. Filtramos URLs, fechas y horas
    if (clean.includes('http') || clean.includes('202') || clean.includes(' pm') || clean.includes(' am')) return;

    // 3. Filtramos los títulos de las pestañas y textos de interfaz que mencionaste
    const isForbidden = forbiddenWords.some(word => cleanLower.includes(word));
    if (isForbidden) return;

    // Si pasó todos los filtros, lo agregamos como usuario
    users.add(clean.toLowerCase());
  });
  
  return Array.from(users);
};