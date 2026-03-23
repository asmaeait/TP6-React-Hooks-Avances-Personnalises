// Compteur avec useReducer - Asma Ait Elmahjoub
import { useReducer } from 'react';

const initialState = { count: 0, historique: [] };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return {
        count: state.count + 1,
        historique: [...state.historique, `+1 → ${state.count + 1}`]
      };
    case 'decrement':
      return {
        count: state.count - 1,
        historique: [...state.historique, `-1 → ${state.count - 1}`]
      };
    case 'reset':
      return { count: 0, historique: [...state.historique, 'Reset → 0'] };
    default:
      throw new Error('Action non reconnue');
  }
}

function Compteur() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <p>Compteur : <strong>{state.count}</strong></p>
      <button onClick={() => dispatch({ type: 'increment' })}>+1</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-1</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
      {state.historique.length > 0 && (
        <div>
          <p style={{ fontSize: '13px', color: '#888', marginTop: '10px' }}>
            Historique :
          </p>
          <ul style={{ fontSize: '13px', color: '#888' }}>
            {state.historique.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Compteur;