# Projet FloraDesk

## Description du projet
La pépinière FloraDesk, spécialisée dans la culture de plantes ornementales, aromatiques et fruitières, souhaite digitaliser la gestion de son inventaire quotidien. Aujourd'hui, le suivi des stocks se fait encore sur papier, entraînant des erreurs de comptage, des ruptures de stock imprévues et une difficulté à anticiper l'arrosage selon les conditions climatiques locales.

FloraDesk est une application web 100 % JavaScript Vanilla (sans framework) qui permet de gérer l'inventaire des plantes et de consulter la météo de la pépinière.

## Technologies utilisées
- HTML5 : structure sémantique de la page
- Tailwind CSS (via CDN) : mise en page et styles responsives
- JavaScript vanilla (ES6, modules) : interactivité et logique côté client
- Open-Meteo (Geocoding API et Forecast API) : météo en temps réel, sans clé API
- localStorage : sauvegarde de l'inventaire et de la dernière ville
- Google Fonts : police Poppins

## Fonctionnalités principales

```text
- Chargement des plantes depuis un fichier `plants.json`.
- Affichage des plantes sous forme de cartes.
- Affichage du nombre total de références.
- Affichage de la quantité globale en stock.
- Affichage de la valeur totale de l'inventaire (en DH).
- Badge « Stock critique » lorsque la quantité est inférieure ou égale à 5.
- Ajout d'une nouvelle plante via un formulaire (modale).
- Modification d'une plante existante (formulaire pré-rempli).
- Suppression d'une plante avec confirmation.
- Validation du formulaire avec Regex et messages d'erreur en temps réel.
- Recherche de plantes par nom.
- Filtrage des plantes par catégorie.
- Tri par nom (A-Z / Z-A), par prix (croissant / décroissant) et par quantité en stock.
- Recherche de la météo par ville (Open-Meteo).
- Affichage de la température, de la condition météo et de la vitesse du vent.
- Conseil d'entretien adapté à la météo.
- Indicateur de chargement et message d'erreur (ville introuvable, erreur réseau).
- Sauvegarde de l'inventaire dans `localStorage`.
- Sauvegarde de la dernière ville recherchée dans `localStorage`.
```

## Architecture du projet

```text
FloraDesk/
├── images/            logo, icônes et images des plantes
├── imgMeteo/          icônes météo (soleil, pluie, neige...)
├── plants/
│   └── plants.json    données initiales des plantes
├── js/
│   ├── main.js        point d'entrée principal
│   ├── api.js         chargement des données (localStorage / plants.json)
│   ├── ui.js          affichage des cartes et calcul des KPIs
│   ├── add.js         ajout, modification et validation du formulaire
│   ├── supp.js        suppression avec confirmation
│   ├── search.js      recherche, filtre par catégorie et tri
│   └── weather.js     météo, conseils, loader et erreurs
├── style.css          styles complémentaires (police Poppins)
├── index.html         page principale
├── .gitignore         fichiers à ne pas envoyer sur GitHub
└── README.md
```

## Installation et lancement

Le projet n'a pas besoin d'installation : Tailwind CSS est chargé par CDN.
Il faut seulement un serveur local, car les modules JavaScript (`import`) et le chargement de `plants.json` ne fonctionnent pas en ouvrant directement le fichier HTML.

### . Lancer avec Live Server (VS Code)

1. Ouvrir le dossier dans VS Code
2. Installer l'extension **Live Server**
3. Clic droit sur `index.html` puis **Open with Live Server**

## Charte graphique

### Couleurs (classes Tailwind utilisées)

| Usage | Classe Tailwind |
|---|---|
| En-tête et cartes des indicateurs | `bg-amber-100` |
| Titres et accents | `text-cyan-800` |
| Texte principal | `text-emerald-900` |
| Champs de recherche | `bg-blue-200` |
| Filtres, tri et conseil météo | `bg-green-100/60` |
| Bouton d'action (Ajouter) | `bg-cyan-800` |
| Stock critique et erreurs | `text-red-700` / `bg-red-100` |

### Police de texte

Poppins (400, 500, 600, 700), chargée depuis Google Fonts.

