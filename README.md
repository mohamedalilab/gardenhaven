# Paradise Nursery Shopping Application

A responsive, multi-page React application for browsing and purchasing houseplants, built with React, Redux Toolkit, and React Router.

## Features

- **Landing Page**: Full-screen background with company branding and call-to-action
- **Product Listing Page**: Browse plants organized by categories (Air Purifiers, Cacti & Succulents, Foliage Plants)
- **Shopping Cart Page**: Manage cart items with quantity controls and real-time totals
- **Persistent Header**: Navigation with dynamic cart count across all pages
- **State Management**: Redux Toolkit for centralized cart state management

## Tech Stack

- React 18
- Redux Toolkit
- React Router DOM
- Vite

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
  ├── components/
  │   ├── Header.jsx
  │   └── Header.css
  ├── pages/
  │   ├── Home.jsx
  │   ├── Home.css
  │   ├── Shop.jsx
  │   ├── Shop.css
  │   ├── Cart.jsx
  │   └── Cart.css
  ├── store/
  │   ├── store.js
  │   └── cartSlice.js
  ├── data/
  │   └── products.js
  ├── App.jsx
  ├── App.css
  ├── main.jsx
  └── index.css
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

