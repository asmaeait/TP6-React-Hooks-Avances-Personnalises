// Hook personnalise useFetch - Asma Ait Elmahjoub
import { useState, useEffect } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  const [tempsChargement, setTempsChargement] = useState(0);

  useEffect(() => {
    const debut = Date.now();
    setChargement(true);
    setErreur(null);

    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error('Erreur reseau');
        return response.json();
      })
      .then((data) => {
        setData(data);
        setTempsChargement(((Date.now() - debut) / 1000).toFixed(2));
      })
      .catch((err) => setErreur(err))
      .finally(() => setChargement(false));
  }, [url]);

  return { data, chargement, erreur, tempsChargement };
}

export default useFetch;