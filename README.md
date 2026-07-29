# AFD MILANO

> Style milanais accessible — prêt-à-porter masculin et féminin, qualité et design intemporel.

## Stack

| | |
|---|---|
| **Framework** | Next.js 16 (App Router + Turbopack) |
| **Langage** | TypeScript |
| **Base de données** | PostgreSQL 16 (Prisma 7) |
| **Cache** | Redis 7 |
| **UI** | Tailwind CSS + shadcn/ui |
| **Paiement** | Stripe (Phase 3) |
| **Auth** | NextAuth.js (Phase 3) |
| **Emails** | Resend (Phase 3) |

## Démarrage rapide

```bash
# 1. Cloner
cd afd_kimi

# 2. Dépendances
npm install

# 3. Environnement
cp .env.example .env
# Éditer .env avec vos clés

# 4. Base de données
docker compose up -d          # PostgreSQL + Redis
npx prisma db push            # Créer les tables
npx tsx prisma/seed.ts        # Données de démo (12 produits)

# 5. Lancer
npm run dev
# → http://localhost:3002
```

## Structure

```
afd_kimi/
├── app/                    # Pages Next.js (App Router)
│   ├── (shop)/            # Pages boutique
│   ├── api/               # Routes API
│   └── generated/prisma/  # Client Prisma généré
├── components/            # Composants React
│   ├── ui/               # shadcn/ui
│   ├── layout/           # Header, Footer, etc.
│   ├── product/          # Cartes, galeries produits
│   ├── cart/             # Panier
│   └── auth/             # Authentification
├── lib/                   # Utilitaires (prisma, stripe, email...)
├── hooks/                 # Hooks React
├── prisma/                # Schéma + migrations + seed
├── types/                 # Types TypeScript
└── templates/             # Templates email
```

## Roadmap

- [x] **Phase 1** — Fondation : BDD, seed, API produits, homepage connectée
- [ ] **Phase 2** — Shopping : pages catégories, fiches produit, panier Redis
- [ ] **Phase 3** — Checkout : Stripe, NextAuth, emails transactionnels
- [ ] **Phase 4** — Lancement : SEO, responsive, perf, landing finale

## Licence

Projet privé — AFD MILANO © 2026
