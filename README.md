<div align="center">

# Dar Zellige

### Application web de gestion d'un restaurant marocain

**Commander à table. Savourer l'instant.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](#technologies)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](#technologies)
[![JavaScript](https://img.shields.io/badge/JavaScript%20vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](#technologies)
[![Sans framework](https://img.shields.io/badge/sans%20framework-sans%20serveur-16211B?style=flat-square)](#architecture)
[![Licence MIT](https://img.shields.io/badge/licence-MIT-2F7659?style=flat-square)](source_code/LICENSE)

[![Démo en ligne](https://img.shields.io/badge/%E2%96%B6%20Démo%20en%20ligne-mohamedait--abbou.github.io%2FDar--Zellige-C1522A?style=flat-square)](https://mohamedait-abbou.github.io/Dar-Zellige/)
[![GitHub](https://img.shields.io/github/stars/mohamedait-abbou/Dar-Zellige?style=flat-square&color=C4933D&logo=github)](https://github.com/mohamedait-abbou/Dar-Zellige)

</div>

<img src="screenshots/01-portail.png" alt="Portail d'accueil Dar Zellige : choix de la table et connexion du personnel" width="100%" />

**Dar Zellige** est une application web **100 % front-end** (HTML, CSS et JavaScript, sans framework ni serveur) qui suit une commande de restaurant marocain de bout en bout : le client commande depuis sa table, la cuisine prépare, la réception sert et encaisse, l'administrateur pilote la carte, la salle et l'équipe.

Les cinq écrans partagent la même couche de données (`js/data.js`) et se synchronisent en direct grâce au `localStorage` du navigateur et à l'événement `storage` : une commande passée côté client apparaît immédiatement en cuisine et à la réception, dans le même navigateur.

| | |
|---|---|
| **Démo en ligne** | [mohamedait-abbou.github.io/Dar-Zellige](https://mohamedait-abbou.github.io/Dar-Zellige/) |
| **Code source** | dossier [`source_code/`](source_code) |
| **Présentation** | [`Presentation_Dynamique.pptx`](Presentation_Dynamique.pptx) — 16 diapositives animées |
| **Rapport** | [`Rapport.pdf`](Rapport.pdf) |
| **Équipe** | HAYTAM · YAHYA · MOHAMED — filière IRISI, FSTG Marrakech |
| **Encadrant** | Prof. Abdeslam Rehaimi — Développement Web Front-End, 2026 – 2027 |

---

## Sommaire

- [Le problème et la solution](#le-problème-et-la-solution)
- [Aperçu de l'application](#aperçu-de-lapplication)
- [Fonctionnalités](#fonctionnalités)
- [Le parcours d'une commande](#le-parcours-dune-commande)
- [Comptes de démonstration](#comptes-de-démonstration)
- [Architecture](#architecture)
- [Structure du projet](#structure-du-projet)
- [Démarrage rapide](#démarrage-rapide)
- [Technologies](#technologies)
- [Vérifications et limites connues](#vérifications-et-limites-connues)
- [Perspectives](#perspectives)
- [Documents et crédits](#documents-et-crédits)

---

## Le problème et la solution

Dans un restaurant, une commande prise à l'oral ou sur papier peut se perdre ou être mal comprise. Le client attend sans savoir où en est sa préparation, et la cuisine comme la salle travaillent sans vue commune.

**Dar Zellige** remplace ce circuit par une commande numérique partagée :

- **le client** choisit sa table, compose son panier et suit sa commande en direct, sans créer de compte ;
- **la cuisine** voit ce qu'il reste à préparer, plat par plat, et fait avancer chaque commande ;
- **la réception** traite les appels, sert, encaisse et met à jour l'état des tables ;
- **l'administrateur** garde une vue d'ensemble : ventes, salle, carte, comptes et réglages.

Le tout fonctionne intégralement dans le navigateur : aucune installation, aucun serveur, aucune base de données.

## Aperçu de l'application

### Espace client

<table>
  <tr>
    <td width="50%"><img src="screenshots/02-client-menu.png" alt="Menu client et panier" width="100%"></td>
    <td width="50%"><img src="screenshots/03-client-suivi.png" alt="Suivi de commande côté client" width="100%"></td>
  </tr>
  <tr>
    <td><strong>Carte et panier</strong> — 12 plats répartis en 4 catégories, recherche, remarque par plat, TVA (10 %) et service (5 %) calculés.<br/><br/></td>
    <td><strong>Suivi en direct</strong> — cinq étapes mises à jour sans recharger la page, historique de la table, paiement simulé et appel du responsable.</td>
  </tr>
</table>

### Cuisine et réception

<table>
  <tr>
    <td width="50%"><img src="screenshots/04-cuisine.png" alt="Vue cuisine : trois colonnes de commandes" width="100%"></td>
    <td width="50%"><img src="screenshots/05-reception.png" alt="Vue réception : appels, service, encaissement" width="100%"></td>
  </tr>
  <tr>
    <td><strong>Cuisine</strong> — bandeau des quantités à préparer, trois colonnes « À faire », « En cours », « Prêtes à servir », priorité aux commandes les plus anciennes, remarques surlignées et retards en rouge.</td>
    <td><strong>Réception</strong> — appels clients, commandes prêtes à servir, encaissement en espèces ou par carte, paiement anticipé et état des tables.</td>
  </tr>
</table>

### Administration

<table>
  <tr>
    <td width="50%"><img src="screenshots/06-admin-dashboard.png" alt="Tableau de bord administrateur" width="100%"></td>
    <td width="50%"><img src="screenshots/07-admin-salle.png" alt="Gestion de la salle et des tables" width="100%"></td>
  </tr>
  <tr>
    <td><strong>Tableau de bord</strong> — revenus du jour comparés à la veille, commandes, panier moyen, tables en service, courbe sur 7 jours et activité de la cuisine et de la salle en temps réel.</td>
    <td><strong>Salle &amp; tables</strong> — compteurs par état, filtres par zone et par état, recherche, changement d'état en un clic et protection des tables ayant une commande active.</td>
  </tr>
  <tr>
    <td><img src="screenshots/08-admin-carte.png" alt="Gestion de la carte et des plats" width="100%"></td>
    <td><img src="screenshots/09-admin-equipe.png" alt="Gestion des comptes de l'équipe" width="100%"></td>
  </tr>
  <tr>
    <td><strong>Carte &amp; plats</strong> — ajout, modification et suppression de plats et de catégories : photo, description, prix, coût, temps de préparation et disponibilité. Un plat masqué disparaît aussitôt du menu client.</td>
    <td><strong>Équipe</strong> — un compte par membre avec un rôle, activation et désactivation, recherche, dernière connexion et garde-fous (au moins un administrateur actif est toujours conservé).</td>
  </tr>
</table>

## Fonctionnalités

### Client — `client.html` (sans compte)

- Choix de la table sur le portail, avec nom facultatif.
- Carte classée en entrées, plats, desserts et boissons ; recherche par nom de plat ou d'ingrédient.
- Remarque spécifique par plat (allergies, sans coriandre…) et remarque générale.
- Panier détaillé : quantités, sous-total, TVA (10 %), service (5 %), total en MAD.
- Paiement par carte à table (simulé) ou en espèces auprès de la réception.
- Suivi en direct en cinq étapes : reçue, préparation, prête, servie, terminée.
- Historique des commandes de la table, addition réglable par carte.
- Appel du responsable avec motif et note, envoyé à la réception.
- Interface bilingue français / anglais et thème clair / sombre.

### Cuisine — `chef.html` (chef, administrateur, manager)

- Bandeau agrégé des quantités restant à préparer pour chaque plat.
- Trois colonnes : **À faire**, **En cours**, **Prêtes à servir**, triées de la plus ancienne à la plus récente.
- Actions par plat : Commencer, Terminé, Annuler ; validation de la commande complète en un clic.
- Repères visuels : remarques clients surlignées, retard signalé en rouge à partir du temps de préparation défini dans la carte.

### Réception — `reception.html` (réception, administrateur, manager)

- Appels clients : motif et note affichés, appel marqué « Traité ».
- Commandes prêtes à servir, marquées « Servie » en un clic.
- Encaissement en espèces ou par carte ; une commande payée en avance reste visible en cuisine.
- État des tables : libre, occupée, réservée, en nettoyage.

### Administration — `admin.html` (administrateur)

- **Tableau de bord** : revenus du jour, commandes, panier moyen, tables en service, courbe sur 7 jours, pouls du service et appels en attente.
- **Salle & tables** : compteurs par état, filtres et recherche, ajout, modification et suppression ; suppression impossible pour une table ayant une commande active.
- **Carte & plats** : gestion complète des plats et des catégories, disponibilité en direct côté client.
- **Équipe** : création et modification des comptes, rôles, activation / désactivation, recherche, dernière connexion.
- **Réglages** : profil du restaurant, apparence, service et facturation, sauvegarde JSON (export / import) et réinitialisation des données de démonstration.

## Le parcours d'une commande

| Étape | Écran | Ce qui se passe |
|---|---|---|
| 1. Commander | Client | Le client choisit sa table, compose son panier et valide. |
| 2. En cuisine | Cuisine | La commande apparaît dans « À faire ». |
| 3. Préparation | Cuisine | Le chef commence un plat : le client voit « Préparation ». |
| 4. Prête | Cuisine | Tous les plats sont terminés : la commande passe « Prête ». |
| 5. Servie | Réception | La réception marque la commande « Servie ». |
| 6. Encaissée | Réception | Le paiement clôture la commande ; la table passe en nettoyage. |

Chaque changement est immédiatement visible sur les autres écrans ouverts dans le même navigateur.

## Comptes de démonstration

Les comptes sont créés automatiquement au premier lancement. Le client n'a pas besoin de compte : il choisit simplement sa table sur le portail.

| Rôle | Identifiant | Mot de passe | Accès |
|---|---|---|---|
| Administrateur | `admin` | `admin123` | `admin.html` — console complète |
| Manager | `manager` | `manager123` | `chef.html`, `reception.html` (voir [limites](#vérifications-et-limites-connues)) |
| Réception | `reception` | `reception123` | `reception.html` |
| Chef | `chef` | `chef123` | `chef.html` |
| Client | — | — | `client.html` (sans compte) |
| Serveur | `waiter` | `waiter123` | Compte d'exemple, désactivé par défaut |

> Données de démonstration uniquement : les mots de passe sont stockés en clair dans le navigateur.

## Architecture

```mermaid
flowchart TB
    subgraph pages["5 pages HTML"]
        P["index.html — Portail"]
        C["client.html — Client"]
        K["chef.html — Cuisine"]
        R["reception.html — Réception"]
        A["admin.html — Administration"]
    end

    subgraph core["js/data.js"]
        S["RestaurantStore<br/>login · menu · commandes · tables · comptes · appels · réglages"]
    end

    L[("localStorage<br/>dz.v1.*")]
    E["Événement storage<br/>synchronisation en direct"]

    P --> S
    C --> S
    K --> S
    R --> S
    A --> S
    S --> L
    L --> E
    E -.-> P
    E -.-> C
    E -.-> K
    E -.-> R
    E -.-> A
```

- **`js/data.js`** joue le rôle de mini-backend : il expose `window.RestaurantStore` (authentification, carte, commandes, tables, comptes, appels, statistiques, sauvegarde) et persiste tout dans `localStorage` sous le préfixe `dz.v1.`.
- Chaque écriture déclenche un événement personnalisé `dz:store` dans l'onglet courant et l'événement natif `storage` dans les autres onglets, ce qui met les écrans à jour en direct.
- **`css/theme.css`** centralise le design : palette zellige, typographies Fraunces et Manrope (auto-hébergées), thèmes clair et sombre, composants et mise en page responsive.
- En cas de navigation privée ou d'ouverture directe en `file://`, la couche de données bascule automatiquement sur un stockage en mémoire.

## Structure du projet

```
Dar Zellige/
├── README.md
├── Presentation_Dynamique.pptx      # Présentation finale (16 diapositives animées)
├── Rapport.pdf                      # Rapport de projet
├── screenshots/                     # Captures d'écran PNG utilisées dans ce README
├── source_code/
│   ├── index.html                   # Portail : choix de la table + connexion
│   ├── client.html                  # Espace client : carte, panier, suivi, appels
│   ├── chef.html                    # Vue cuisine
│   ├── reception.html               # Vue réception
│   ├── admin.html                   # Console d'administration (5 vues)
│   ├── css/theme.css                # Design system et thèmes
│   ├── js/data.js                   # Couche de données partagée (RestaurantStore)
│   ├── js/client.js                 # Logique de l'espace client
│   ├── js/chef.js                   # Logique de la cuisine
│   ├── js/reception.js              # Logique de la réception
│   ├── js/admin.js                  # Logique de l'administration
│   ├── fonts/                       # Fraunces et Manrope (woff2)
│   ├── img/                         # Photos (héros, plats) + CREDITS.md
│   └── LICENSE                      # Licence MIT
└── .github/workflows/pages.yml      # Déploiement automatique de la démo (GitHub Pages)
```

## Démarrage rapide

### En ligne

La démo est déployée automatiquement sur GitHub Pages à chaque mise à jour de `main` :
**[mohamedait-abbou.github.io/Dar-Zellige](https://mohamedait-abbou.github.io/Dar-Zellige/)**

### En local

```bash
cd source_code
python3 -m http.server 8000
```

Ouvrir ensuite [http://localhost:8000](http://localhost:8000) dans deux onglets ou plus (par exemple le client et la cuisine) pour voir la synchronisation en direct.

> Ouvrir directement `source_code/index.html` fonctionne aussi, mais un serveur local — ou GitHub Pages — est recommandé pour partager les données entre onglets.

## Technologies

| Élément | Choix |
|---|---|
| Interface | HTML5 sémantique, CSS3 (variables, grille, responsive, thèmes clair/sombre) |
| Logique | JavaScript vanilla (ES6+), modules IIFE, aucun framework ni dépendance |
| Données | `localStorage` + événement `storage` + événement personnalisé `dz:store` |
| Police | Fraunces (titres) et Manrope (texte), fichiers woff2 locaux |
| Images | Photos Pexels (voir [`source_code/img/CREDITS.md`](source_code/img/CREDITS.md)) |
| Déploiement | GitHub Pages (workflow GitHub Actions) |
| Documentation | `README.md`, `Presentation_Dynamique.pptx`, `Rapport.pdf` |

## Vérifications et limites connues

**Ce qui a été validé** — des tests automatisés ont vérifié, sans erreur JavaScript :

- en cuisine : la connexion, le démarrage d'un plat et la validation d'une commande ;
- à la réception : la connexion, le traitement d'un appel, le service et l'encaissement.

**À vérifier manuellement** — les autres parcours (commande complète côté client, gestion de la salle, de la carte et des comptes) n'étaient pas couverts par ces tests automatisés.

**Limites de la démonstration** — assumées pour un projet 100 % front-end :

- les données restent dans un seul navigateur (`localStorage`) et ne sont pas partagées entre plusieurs postes ;
- les mots de passe sont enregistrés en clair ;
- le paiement est simulé ;
- le portail redirige le rôle `manager` vers la console d'administration, qui n'accepte que le rôle `admin` (le manager peut ouvrir directement `chef.html` et `reception.html`) ;
- la console d'administration est en anglais, tandis que le portail, l'espace client, la cuisine et la réception sont bilingues français / anglais.

## Perspectives

- Ajouter un **backend et une base de données** pour partager les données entre plusieurs postes.
- Mettre en place une **authentification sécurisée** : mots de passe hachés et sessions.
- Remplacer `localStorage` par une **API**, sans modifier les écrans, grâce à l'isolation de la couche `data.js`.
- Étendre les **tests automatisés** à l'ensemble des parcours.
- Corriger la redirection du rôle `manager` et traduire la console d'administration.

## Documents et crédits

- **Présentation** : [`Presentation_Dynamique.pptx`](Presentation_Dynamique.pptx) — 16 diapositives, transitions et animations, notes de présentateur.
- **Rapport de projet** : [`Rapport.pdf`](Rapport.pdf).
- **Photos** : Pexels — auteurs et licences détaillés dans [`source_code/img/CREDITS.md`](source_code/img/CREDITS.md). Le motif zellige et les icônes de la présentation ont été générés pour ce projet (Lucide, licence ISC).
- **Licence** : MIT — voir [`source_code/LICENSE`](source_code/LICENSE).

---

<div align="center">

**Dar Zellige** — projet de **Développement Web Front-End**  
Filière **IRISI** · Faculté des Sciences et Techniques de Marrakech (FSTG) · Université Cadi Ayyad  
Réalisé par **HAYTAM · YAHYA · MOHAMED** — encadré par **Prof. Abdeslam Rehaimi**  
Année universitaire **2026 – 2027**

</div>
