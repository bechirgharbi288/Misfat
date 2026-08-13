# Misfat Stock — Système de gestion des stocks

Application full-stack (MySQL/WAMP, Express, React, Node.js) pour la gestion
des stocks de produits (filtres huile, air, carburant, habitacle).

## Fonctionnalités

- Authentification (JWT) avec rôles admin / magasinier
- CRUD complet des produits (référence, catégorie, seuil d'alerte, emplacement...)
- Entrées / sorties de stock avec mise à jour automatique des quantités
- Tableau de bord avec alertes de rupture de stock et valeur du stock
- Historique des mouvements

## Prérequis

- Node.js 18+ installé
- **WAMP Server** installé et démarré (icône verte dans la barre des tâches)

## Installation avec WAMP

### 1. Créer la base de données

1. Démarrez WAMP (l'icône doit être **verte**)
2. Ouvrez [http://localhost/phpmyadmin](http://localhost/phpmyadmin) dans votre navigateur
3. Cliquez sur **Nouvelle base de données**, nommez-la `misfat_stock`, puis **Créer**

Vous n'avez rien d'autre à faire dans phpMyAdmin : les tables seront créées
automatiquement par le backend au premier démarrage.

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Par défaut, `.env` est déjà configuré pour WAMP (`root` sans mot de passe,
port `3306`). Si votre WAMP utilise un mot de passe MySQL différent,
modifiez `DB_PASSWORD` dans `.env`.

Lancez le serveur :

```bash
npm run dev
```

Vous devriez voir :
```
Connexion MySQL (WAMP) réussie.
Tables synchronisées avec la base MySQL.
Serveur démarré sur le port 5000
```

Créez ensuite le premier compte admin (dans un nouveau terminal, backend/) :

```bash
node seedAdmin.js
```

Cela crée le compte : `admin@misfat.tn` / `admin123` (à changer ensuite).

Le serveur tourne sur `http://localhost:5000`.

### Dépannage WAMP courant

- **"Connexion MySQL... erreur"** → vérifiez que l'icône WAMP est bien verte
  (pas orange) et que rien d'autre n'utilise déjà le port 3306.
- **Port 3306 déjà utilisé** → un autre service MySQL tourne peut-être déjà
  (XAMPP, MySQL Workbench...). Arrêtez-le ou changez `DB_PORT` dans WAMP.
- **Erreur d'accès / mot de passe** → par défaut WAMP utilise l'utilisateur
  `root` sans mot de passe. Vérifiez vos identifiants dans phpMyAdmin
  (onglet "Comptes utilisateurs").

### 2. Frontend

Dans un autre terminal :

```bash
cd frontend
npm install
npm run dev
```

L'application est accessible sur `http://localhost:5173`.

## Structure du projet

```
misfat-stock/
├── backend/
│   ├── config/db.js          # Connexion MySQL (WAMP) via Sequelize
│   ├── models/                # Produit, User, MouvementStock + associations (index.js)
│   ├── controllers/           # Logique métier
│   ├── routes/                # Routes API
│   ├── middleware/auth.js     # Vérification JWT
│   ├── seedAdmin.js           # Création du premier compte admin
│   └── server.js              # Point d'entrée (sync auto des tables)
└── frontend/
    └── src/
        ├── pages/              # Login, Dashboard, Produits, Mouvements
        ├── components/         # Navbar, ProduitModal, PrivateRoute
        ├── context/AuthContext.jsx
        └── services/api.js     # Client axios
```

## Prochaines étapes possibles (pour enrichir le stage)

- Export des rapports en PDF/Excel
- Gestion des fournisseurs (fiche complète)
- Notifications par email lors d'une rupture de stock
- Gestion des utilisateurs (page admin pour créer/désactiver des comptes)
- Traçabilité par lot de production
- Graphiques d'évolution du stock (recharts)
- Tests unitaires (Jest) et tests d'intégration (Supertest)

## Identifiants de test

- Email : `admin@misfat.tn`
- Mot de passe : `admin123`
