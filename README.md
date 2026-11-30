# Carnet de voyage Japon & Thaïlande

**Lien à partager : https://vincetheprincex.github.io/voyage-japon-thailande/**

Une app web pour téléphone (PWA). Il suffit d'un lien pour l'ouvrir, elle s'installe sur l'écran d'accueil et marche hors-ligne.

## Fichiers

| Fichier | Rôle |
|---|---|
| `data.js` | **Tout le contenu du voyage** : programme, réservations, infos pratiques. C'est le seul fichier à modifier au quotidien. |
| `index.html`, `styles.css`, `app.js` | Structure, design et logique de l'app |
| `sw.js` | Mode hors-ligne |
| `img/` | Photos (Unsplash, licence libre), gardées en cache pour le mode hors-ligne |
| `photos/` | Nos photos du carnet, une sous-dossier par jour (créé par `outils/ajouter_photos.py`) |
| `outils/ajouter_photos.py` | Prépare les photos du jour : `python outils/ajouter_photos.py 2026-12-27 IMG_1.jpg IMG_2.jpg` (taille réduite, miniature, GPS et métadonnées retirés), puis ajouter les lignes affichées dans `journal` (data.js) |
| `manifest.webmanifest`, `icons/` | Installation sur l'écran d'accueil |

## Mettre l'app en ligne (GitHub Pages, gratuit)

À faire une seule fois :

1. Sur github.com : **New repository**, nom par exemple `voyage-japon-thailande`, en **Public** (obligatoire pour GitHub Pages gratuit).
2. Envoyer les fichiers de ce dossier : **Add file → Upload files**, glisser tous les fichiers et le dossier `icons/`, puis **Commit**.
3. **Settings → Pages** → Source : *Deploy from a branch*, branche `main`, dossier `/ (root)` → **Save**.
4. Après 1 à 2 minutes, l'app est en ligne à l'adresse `https://<ton-pseudo>.github.io/voyage-japon-thailande/`.

C'est ce lien que tu partages. **Les autres n'ont besoin d'aucun compte.**

## Installer sur le téléphone

- **iPhone (Safari)** : ouvrir le lien → bouton Partager → *Sur l'écran d'accueil*.
- **Android (Chrome)** : ouvrir le lien → menu ⋮ → *Ajouter à l'écran d'accueil* (ou *Installer l'application*).

Il faut ouvrir l'app une fois avec du réseau. Ensuite elle marche sans connexion.

## Mettre à jour le contenu

Modifier `data.js`, puis le renvoyer sur GitHub (*Upload files*, qui remplace l'ancien). Les téléphones récupèrent la nouvelle version à la prochaine ouverture avec du réseau.

## ⚠️ Confidentialité

Le dépôt GitHub et le site sont **publics** : n'importe qui ayant le lien peut les voir. **Ne pas mettre** de numéros de passeport, de données bancaires ni de copies de documents. Pour les références de réservation, mieux vaut ne mettre que la fin du numéro, parce qu'une référence associée à un nom suffit parfois pour modifier ou annuler une réservation.

## Tester sur l'ordinateur

```powershell
python -m http.server 8790
```
Puis ouvrir http://localhost:8790.
