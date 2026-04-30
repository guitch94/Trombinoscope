# 📸 Trombinoscope

Application de trombinoscope développée avec Vue.js (frontend) et AdonisJS (backend).

## 🚀 Fonctionnalités

- Affichage des personnes (trombinoscope)
- Ajout / modification / suppression (admin)
- Authentification admin (login)
- Upload de photos
- Interface simple et responsive

## 🧱 Stack technique

- Frontend : Vue 3 + Vite
- Backend : AdonisJS
- Base de données : MySQL
- Auth : Access Tokens (AdonisJS)
- Stockage images : /public/uploads

## ⚙️ Installation

### 1. Cloner le projet

git clone https://github.com/guitch94/Trombinoscope.git
cd Trombinoscope

### 2. Backend

cd backend
npm install

Créer un fichier .env :

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_DATABASE=trombinoscope

Lancer les migrations :

node ace migration:run

Démarrer le serveur :

node ace serve --watch

### 3. Frontend

cd frontend
npm install
npm run dev

## 🔐 Accès admin

Aucun utilisateur n’est fourni par défaut.

Créer un admin manuellement (base de données ou script).

## 📂 Structure

/backend
/frontend

## 📸 Upload des images

Les images sont stockées dans :

backend/public/uploads/photos

Ce dossier n’est pas versionné (gitignore).

## 🧠 Remarques

- Le champ "role" dans people correspond à une fonction (élève, enseignant, etc.)
- Le rôle admin concerne uniquement les utilisateurs connectés

## 👨‍💻 Auteur

Guillaume Blanco
