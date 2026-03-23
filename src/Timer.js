// Timer avec nettoyage useEffect - Asma Ait Elmahjoub
import { useState, useEffect } from 'react';

function Timer() {
  const [secondes, setSecondes] = useState(0);
  const [actif, setActif] = useState(true);
  const [dateHeure, setDateHeure] = useState(new Date().toLocaleString('fr-FR'));

  useEffect(() => {
    if (!actif) return;

    const idTimer = setInterval(() => {
      setSecondes((s) => s + 1);
    }, 1000);

    const idDate = setInterval(() => {
      setDateHeure(new Date().toLocaleString('fr-FR'));
    }, 1000);

    return () => {
      clearInterval(idTimer);
      clearInterval(idDate);
    };
  }, [actif]);

  function reset() {
    setSecondes(0);
  }

  function formatTemps(s) {
    const min = Math.floor(s / 60);
    const sec = s % 60;
    return `${min}m ${sec}s`;
  }

  return (
    <div>
      <p>Temps ecoule : <strong>{formatTemps(secondes)}</strong></p>
      <p style={{ fontSize: '13px', color: '#888' }}>
        Date et heure : {dateHeure}
      </p>
      <button onClick={() => setActif(!actif)}>
        {actif ? 'Pause' : 'Reprendre'}
      </button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Timer;