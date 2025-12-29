# LB-Label 📬

[![CI](https://github.com/JuLo-sideproject/LB-Label/actions/workflows/ci.yml/badge.svg)](https://github.com/JuLo-sideproject/LB-Label/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18-brightgreen)](https://nodejs.org)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

Mailbox Label Generator - Create printable labels for RENZ-compatible mailbox holders.

## 🎯 Fonctionnalités

- ✅ **Interface intuitive** - Formulaire simple pour saisir les informations
- ✅ **Aperçu en temps réel** - Visualisez vos étiquettes avant impression
- ✅ **Export PDF haute qualité** - Téléchargez des PDFs prêts à imprimer
- ✅ **Partage par lien** - Partagez votre configuration via URL
- ✅ **Mode sombre** - Interface adaptative claire/sombre
- ✅ **Responsive** - Fonctionne sur mobile, tablet et desktop
- ✅ **Aucun compte requis** - Utilisez le service sans inscription

## 📐 Spécifications

- **Format d'étiquettes** : 99mm × 24mm (compatible RENZ post-2014)
- **Format de page** : A4 (210mm × 297mm)
- **Disposition** : 2 colonnes × 11 lignes = 22 étiquettes par page
- **Typography** : Adaptive font sizing (10-13px based on residents count)
- **Impression** : Compatible jet d'encre et laser
- **Compatibilité** : RENZ mailbox holders and similar models

## 🚀 Installation & Développement

### Prérequis

- Node.js 18+
- npm ou yarn

### Installation

```bash
# Cloner le projet
git clone https://github.com/JuLo-sideproject/LB-Label.git
cd LB-Label

# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.example .env.local

# Lancer le serveur de développement
npm run dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

### Scripts disponibles

```bash
npm run dev       # Lancer en mode développement (avec Turbopack)
npm run build     # Construire pour la production
npm run start     # Lancer en production
npm run lint      # Vérifier le code avec ESLint
npm test          # Lancer les tests en mode watch
npm run test:ci   # Lancer les tests en mode CI
```

## 🧪 Tests

Ce projet utilise Jest et React Testing Library pour les tests.

### Lancer les tests

```bash
# Tests en mode watch (développement)
npm test

# Tests en mode CI (une seule fois)
npm run test:ci
```

### Couverture des tests

La suite de tests couvre :
- ✅ **ResidentForm** : Validation de formulaire, création d'étiquettes, interactions utilisateur
- ✅ **FormActions** : Génération PDF, liens de partage, fonction de réinitialisation
- ✅ **LabelContext** : Gestion d'état, opérations CRUD, encodage/décodage URL

**Couverture actuelle** : 25 tests ✅

## 🛠️ Stack Technique

- **Framework** : Next.js 16 (App Router + Turbopack)
- **Runtime** : React 19
- **Language** : TypeScript 5+
- **Styling** : Tailwind CSS v3
- **UI Components** : shadcn/ui (Radix UI)
- **PDF** : @react-pdf/renderer
- **Validation** : Zod
- **Testing** : Jest + React Testing Library
- **Dark Mode** : next-themes
- **Icons** : Lucide React

## 📦 Structure du Projet

```
LB-Label/
├── src/
│   ├── app/                    # Pages Next.js
│   │   ├── layout.tsx         # Layout racine
│   │   ├── page.tsx           # Page d'accueil
│   │   ├── ClientApp.tsx      # Application client
│   │   └── globals.css        # Styles globaux
│   ├── components/
│   │   ├── forms/             # Formulaires
│   │   ├── preview/           # Aperçu
│   │   ├── pdf/               # Génération PDF
│   │   └── ui/                # Composants UI réutilisables
│   ├── context/               # Context React
│   ├── hooks/                 # Hooks personnalisés
│   └── lib/                   # Utilitaires
│       ├── types.ts           # Types TypeScript
│       ├── constants.ts       # Constantes
│       ├── validation.ts      # Schémas Zod
│       └── url-encoding.ts    # Encodage/décodage URL
├── public/                    # Assets statiques
└── package.json
```

## 🎨 Utilisation

1. **Remplir les informations**
   - Numéro d'appartement (obligatoire)
   - Bâtiment et étage (optionnel)

2. **Ajouter les résidents**
   - Saisissez le nom et cliquez sur "Ajouter"
   - Appuyez sur Entrée pour ajouter rapidement

3. **Visualiser l'aperçu**
   - Les étiquettes apparaissent en temps réel à droite
   - Aperçu réduit pour l'écran

4. **Télécharger ou partager**
   - **Télécharger PDF** : Génère un fichier PDF prêt à imprimer
   - **Partager par lien** : Crée un lien à partager (copié automatiquement)

## 🖨️ Impression

1. Téléchargez le PDF généré
2. Ouvrez-le avec un lecteur PDF
3. Imprimez sur papier A4 standard
4. Paramètres d'impression :
   - Format : A4
   - Orientation : Portrait
   - Échelle : 100% (taille réelle)
   - Marges : Par défaut

5. Découpez les étiquettes en suivant les bordures

## 🚀 Déploiement (Vercel)

### Déploiement automatique

Le moyen le plus simple est d'utiliser [Vercel](https://vercel.com/) :

1. Push votre code sur GitHub
2. Importez le projet dans Vercel
3. Vercel détectera automatiquement Next.js
4. Configurez les variables d'environnement :
   - `NEXT_PUBLIC_BASE_URL` = votre URL de production

### Déploiement manuel

```bash
# Installer Vercel CLI
npm install -g vercel

# Déployer
vercel

# Déployer en production
vercel --prod
```

### Autres plateformes

Le projet peut aussi être déployé sur :
- Netlify
- AWS Amplify
- Google Cloud Run
- Docker

## 🔧 Configuration

### Variables d'environnement

Créez un fichier `.env.local` :

```env
# URL de base de l'application
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Personnalisation des dimensions

Pour modifier les dimensions des étiquettes, éditez `src/lib/constants.ts` :

```typescript
export const LABEL_DIMENSIONS = {
  WIDTH: 103,   // Largeur en mm
  HEIGHT: 28,   // Hauteur en mm
} as const;
```

## 🤝 Contribution

Les contributions sont les bienvenues !

1. Fork le projet
2. Créez votre branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence ISC.

## 🙏 Remerciements

- [Next.js](https://nextjs.org/) - Le framework React
- [@react-pdf/renderer](https://react-pdf.org/) - Génération PDF
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [next-themes](https://github.com/pacocoursey/next-themes) - Gestion du dark mode

## 📞 Support

Pour toute question ou problème :
- Ouvrez une [issue](https://github.com/JuLo-sideproject/LB-Label/issues)

## 🌟 Contributors

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

Made with care to simplify mailbox label management
