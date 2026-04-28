# Category Catalog

A scalable category-based product catalog application built with Next.js, TypeScript, and Material UI.

## Overview

This project follows a layered architecture to keep features maintainable, modular, and easy to scale.

The current codebase is a single frontend repository (not a monorepo yet), but it is organized in a way that can be expanded to multi-app/backend-friendly architecture later.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- React 18
- Material UI (MUI)
- CSS Modules

## Architecture

The code is structured with clear separation of concerns:

- `src/app`: Route layer with pages, dynamic routes, loading states, and not-found handling
- `src/modules`: Feature modules for home, category, and item detail views
- `src/services`: Application/business orchestration layer
- `src/repositories`: Data access abstractions and concrete repository implementations
- `src/data`: Local data source (`catalog.json`)
- `src/shared`: Shared reusable UI components and theme setup
- `src/types`: Domain types and contracts
- `src/utils`: Utility functions

## Features

- Category-wise product browsing
- Dynamic category and item detail routes
- Reusable, component-driven UI
- Loading and not-found UX states
- Layered design ready for future API/backend integration

## Project Structure

```text
src/
  app/
  modules/
  services/
  repositories/
  data/
  shared/
  types/
  utils/
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build and Run (Production)

```bash
npm run build
npm run start
```

## Deployment

Recommended deployment platform: [Vercel](https://vercel.com/).
