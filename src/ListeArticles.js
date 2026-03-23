// Liste articles avec hook personnalise - Asma Ait El Mahjoub
import { useState } from 'react';
import useFetch from './useFetch';

function ListeArticles() {
  const [limite, setLimite] = useState(5);
  const { data, chargement, erreur, tempsChargement } = useFetch(
    `https://jsonplaceholder.typicode.com/posts?_limit=${limite}`
  );

  if (chargement) return <p>Chargement en cours...</p>;
  if (erreur) return <p>Erreur : {erreur.message}</p>;

  return (
    <div>
      <div style={{ marginBottom: '10px' }}>
        <button onClick={() => setLimite(5)}>5 articles</button>
        <button onClick={() => setLimite(10)}>10 articles</button>
        <button onClick={() => setLimite(20)}>20 articles</button>
      </div>
      <p style={{ fontSize: '13px', color: '#888', marginBottom: '10px' }}>
        {data.length} articles charges en {tempsChargement}s
      </p>
      <ul>
        {data.map((article) => (
          <li key={article.id} style={{ marginBottom: '6px' }}>
            <strong>#{article.id}</strong> — {article.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListeArticles;