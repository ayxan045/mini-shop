# MiniShop — Fashion E-Commerce Frontend

A modern fashion e-commerce SPA built with React 18, TypeScript, React Router v6, Axios, and Tailwind CSS.

## Quick Start

```bash
npm install
npm run dev
```

App runs at **http://localhost:5173**

## Tech Stack

| Tool | Version |
|---|---|
| React | 18+ |
| TypeScript | 5+ |
| React Router | v6 |
| Axios | 1.6+ |
| Tailwind CSS | 3.4+ |
| Vite | 5+ |

## Project Structure

```
src/
├── api/            # Axios instance + service functions
├── components/
│   ├── common/     # ProductCard, Skeleton, StarRating, ErrorMessage
│   ├── layout/     # Navbar, Footer, Layout
│   ├── home/       # HeroBanner, CategoryBanner, FeaturedProducts
│   ├── category/   # FilterBar
│   ├── product/    # ImageGallery, VariantSelector
│   └── cart/       # CartItemRow
├── context/        # CartContext, WishlistContext
├── hooks/          # useProducts
├── pages/          # HomePage, CategoryPage, ProductDetailPage, CartPage, WishlistPage
└── types/          # TypeScript interfaces
```

## Routes

| Path | Page |
|---|---|
| `/` | Homepage |
| `/category/:slug` | Category / Filtered products |
| `/product/:id` | Product Detail |
| `/cart` | Shopping Cart |
| `/wishlist` | Wishlist |

## API

Powered by [DummyJSON](https://dummyjson.com). No API key required.

## Features

- Product listing with filtering (category, price range) and sorting
- Product detail with image gallery and variant selection (size + color)
- Cart with quantity management, persisted to localStorage
- Wishlist persisted to localStorage
- Search functionality
- Loading skeletons and error handling with retry
- Fully responsive layout
