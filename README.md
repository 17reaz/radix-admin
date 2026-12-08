# Radix Admin

A responsive admin dashboard starter built with **Bun + Vite + React + TypeScript** and **Radix UI Primitives**.

## Stack

- Bun for package management and scripts
- Vite + React + TypeScript
- Radix UI Primitives (Avatar, Dialog, Dropdown Menu, Select, Switch, Tooltip)
- Tailwind CSS v4 (Vite plugin) with a polished, borderless showcase UI
- Lucide React icons
- Recharts for dashboard analytics

## Included demo screens

- **Overview** — KPI cards, revenue chart, sales channels, recent orders
- **Customers** — customer list and summary metrics
- **Orders** — searchable order table and create-demo-order dialog
- **Products** — catalog and inventory status
- **Analytics** — revenue performance
- **Settings** — appearance preferences and dark mode

The dashboard uses local sample data. Authentication, API, and database integration are intentionally not included yet.

## Getting started

Install [Bun](https://bun.sh), then run:

```bash
bun install
bun run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
bun run build
bun run preview
```

## Project structure

```
src/
  App.tsx       # Dashboard layout, demo pages and interactions
  index.css     # Theme tokens and responsive styles
  main.tsx      # React entry point
```
