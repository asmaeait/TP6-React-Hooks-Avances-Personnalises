// Compteur de rendus avec useRef - Asma Ait Elmahjoub
import { useRef, useEffect, useState } from 'react';

function CompteurRendu() {
  const compteur = useRef(0);
  const [input, setInput] = useState('');

  useEffect(() => {
    compteur.current += 1;
    console.log(`Rendu numero ${compteur.current} effectue.`);
  });

  return (
    <div>
      <p>Nombre de rendus : <strong>{compteur.current}</strong></p>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Tape ici pour voir les rendus..."
      />
      <p style={{ fontSize: '13px', color: '#888', marginTop: '8px' }}>
        Chaque frappe au clavier declenche un nouveau rendu.
        Ouvre la console (F12) pour voir les logs.
      </p>
    </div>
  );
}

export default CompteurRendu;