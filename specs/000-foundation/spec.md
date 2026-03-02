SPEC 000 — FOUNDATION
1. Objectif

Initialiser une base technique propre, reproductible et multi-agent pour la plateforme d’e-examens décrite dans le CDC v4 Cahier des charges Plateforme v4 par ChatGPT (trouvable root du projet)

Cahier des charges Plateforme v…

.

Cette spec ne doit implémenter AUCUNE logique métier.

Elle met en place :

monorepo

stack technique imposée

infrastructure locale

CI minimale

standards de code

scripts de validation

base Postgres vide + migrations initiales

squelette des 3 apps

2. Stack imposée
Monorepo

pnpm

turborepo

Apps

/apps/web → Next.js (App Router)

/apps/api → NestJS

/apps/candidate → Tauri v2 + Rust

Packages

/packages/contracts

/packages/ui

/packages/lint-config

/packages/tsconfig

/packages/test-utils

Infra

/infra/docker

/infra/migrations

/docs

Arborescence conforme au CDC 

Cahier des charges Plateforme v…

.

3. Contraintes non négociables

Issues directement du CDC 

Cahier des charges Plateforme v…

 :

Clean Architecture

Tests unitaires ≥ 80% (objectif futur)

OpenAPI sera source of truth (non implémenté ici mais dossier prêt)

Toute feature = migration + endpoint + UI + tests

4. Ce que l’agent doit produire
4.1 Monorepo opérationnel

Commande suivante doit fonctionner :

pnpm install
pnpm build
4.2 Turborepo configuré

Pipelines :

build

lint

test

4.3 Docker compose local

Dans /infra/docker :

Services :

postgres (15+)

redis (optionnel)

minio (optionnel mais préparé)

Commande :

docker compose up

Doit démarrer la base.

5. Base de données

Créer :

première migration SQL vide (baseline)

script pnpm db:migrate

script pnpm db:reset

Connexion configurable via .env.

Aucune table métier encore.

6. Apps — état minimal requis
Web

Page / affiche “Web app ready”

Build Next.js OK

API

NestJS bootstrap

Endpoint GET /health → 200 OK

Swagger activé (vide)

Candidate (Tauri)

App Windows buildable

Fenêtre s’ouvre

Affiche “Candidate app ready”

tauri build fonctionne sur Windows

7. Scripts obligatoires

À la racine :

pnpm lint
pnpm test
pnpm build
pnpm dev
pnpm db:migrate
pnpm db:reset
8. Lint / Qualité

ESLint configuré

Prettier

TypeScript strict mode

Rust clippy activé

9. CI minimale

Pipeline avec jobs :

Install

Lint

Build

Test

Support Windows runner obligatoire (préparation pour Tauri futur).

10. Definition of Done (non négociable)

La spec 000 est TERMINÉE uniquement si :

pnpm install OK

pnpm lint OK

pnpm test OK

pnpm build OK

docker compose up démarre Postgres

GET /health retourne 200

Tauri Windows build réussi

Aucun warning critique.
Aucune erreur TypeScript.
Aucun TODO dans le code généré.

11. Interdictions

Pour cette spec :

Ne PAS implémenter auth

Ne PAS créer tables métier

Ne PAS créer endpoints métier

Ne PAS implémenter anti-triche

Ne PAS écrire logique d’examen

12. Résultat attendu

À la fin :

Le repo doit ressembler à une plateforme prête à recevoir les specs métier suivantes :

100-backend-core

200-web-admin

300-tauri-candidate

400-ci-packaging
