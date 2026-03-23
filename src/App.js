// Application principale - Asma Ait El Mahjoub
import Compteur from './Compteur';
import FocusInput from './FocusInput';
import CompteurRendu from './CompteurRendu';
import ListeArticles from './ListeArticles';
import Timer from './Timer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <h1 className="titre">TP Hooks Avances</h1>

      <div className="card">
        <h2>Compteur avec useReducer</h2>
        <p className="description">
          useReducer gere l'etat complexe avec des actions nommees.
        </p>
        <Compteur />
      </div>

      <div className="card">
        <h2>Focus avec useRef</h2>
        <p className="description">
          useRef pointe vers un element DOM sans declencher de re-rendu.
        </p>
        <FocusInput />
      </div>

      <div className="card">
        <h2>Compteur de rendus</h2>
        <p className="description">
          useRef garde une valeur persistante sans re-rendu.
        </p>
        <CompteurRendu />
      </div>

      <div className="card">
        <h2>Liste articles avec useFetch</h2>
        <p className="description">
          Hook personnalise qui recupere des donnees depuis une API.
        </p>
        <ListeArticles />
      </div>

      <div className="card">
        <h2>Timer avec nettoyage</h2>
        <p className="description">
          useEffect avec clearInterval pour eviter les fuites memoire.
        </p>
        <Timer />
      </div>
    </div>
  );
}

export default App;