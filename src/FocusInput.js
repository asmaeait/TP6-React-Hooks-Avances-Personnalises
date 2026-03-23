// Focus input avec useRef - Asma Ait Elmahjoub
import { useRef, useState } from 'react';

function FocusInput() {
  const inputRef = useRef(null);
  const [texte, setTexte] = useState('');
  const [nbFocus, setNbFocus] = useState(0);

  function handleClick() {
    inputRef.current.focus();
    setNbFocus(nbFocus + 1);
  }

  function handleClear() {
    setTexte('');
    inputRef.current.focus();
  }

  return (
    <div>
      <input
        ref={inputRef}
        value={texte}
        onChange={(e) => setTexte(e.target.value)}
        placeholder="Tapez quelque chose ici..."
      />
      <button onClick={handleClick}>Mettre le focus</button>
      <button onClick={handleClear}>Effacer</button>
      {nbFocus > 0 && (
        <p style={{ fontSize: '13px', color: '#888', marginTop: '8px' }}>
          Focus donne {nbFocus} fois
        </p>
      )}
      {texte && (
        <p style={{ fontSize: '13px', color: '#534AB7', marginTop: '4px' }}>
          Vous avez tape : {texte}
        </p>
      )}
    </div>
  );
}

export default FocusInput;