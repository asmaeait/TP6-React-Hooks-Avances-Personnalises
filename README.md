# TP6 — React : Découverte des Hooks Avancés et des Hooks Personnalisés

---

## Objectifs

- Utiliser useReducer pour gerer un etat complexe
- Manipuler le DOM avec useRef
- Creer un Hook personnalise
- Gerer des effets avec nettoyage useEffect

---

## Installation

```bash
npm install
npm start
```

---

## Structure

<img width="459" height="729" alt="image" src="https://github.com/user-attachments/assets/9fcfbb01-5787-4c9c-b830-ef4830f5fbc9" />


---

## Composants

### Compteur avec useReducer
Gere un compteur avec trois actions : incrementer, decrementer et reset. Affiche un historique de toutes les actions effectuees.

### FocusInput avec useRef
Utilise useRef pour pointer vers un champ input et lui donner le focus au clic. Inclut un bouton Effacer et affiche le texte tape en temps reel.

### CompteurRendu
Utilise useRef pour compter le nombre de rendus du composant sans declencher de re-rendu supplementaire. Chaque frappe au clavier incremente le compteur.

### useFetch (Hook personnalise)
Hook personnalise qui recupere des donnees depuis une API externe. Gere les etats de chargement, d'erreur et mesure le temps de chargement.

### ListeArticles
Utilise le hook useFetch pour afficher des articles depuis jsonplaceholder. Permet de choisir 5, 10 ou 20 articles avec des boutons.

### Timer avec nettoyage
Chronometre avec boutons Pause et Reset. Affiche aussi la date et l'heure en temps reel. Utilise clearInterval pour eviter les fuites memoire.

---

## Captures d'ecran

### Compteur useReducer avec historique
<img width="433" height="317" alt="tp6-1" src="https://github.com/user-attachments/assets/249d308d-58e2-4dd0-b2c1-e286a03960e9" />


### Focus useRef et Compteur de rendus
<img width="407" height="291" alt="tp6-2" src="https://github.com/user-attachments/assets/343669c5-3c57-42ef-8b99-82f0c09d5311" />

### Liste articles et Timer
<img width="458" height="451" alt="tp6-3" src="https://github.com/user-attachments/assets/34a612e6-28ae-44e1-ae28-c42dd9d2ab47" />

---
