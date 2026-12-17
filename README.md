# ✨ Wardrobe AI — Your Style, Your World

An AI-powered wardrobe and virtual styling platform where users can upload their clothes, organize their wardrobe, create outfits, try them virtually, and get smart outfit recommendations.

![Wardrobe AI](https://img.shields.io/badge/Wardrobe-AI-brown?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge)
![Vite](https://img.shields.io/badge/Vite-6-purple?style=for-the-badge)

## 🎯 Features

- 👗 **Digital Wardrobe** — Upload and organize all your clothing items
- 👀 **Virtual Try-On** — Mix and match outfits before wearing them
- 🤖 **AI Recommendations** — Get outfit suggestions based on occasion, season & style
- ❤️ **Favorites** — Save your best looks for quick access
- 🔍 **Discover** — Explore curated outfit ideas for every occasion
- 👤 **Personal Profile** — Set style preferences, favorite colors & more

## 🎨 Design System

The app uses a **Brown + Lemon Yellow + Cream** premium color palette:

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Brown | `#4A2C20` | Navigation, text, buttons |
| Lemon Yellow | `#F4E85C` | CTA buttons, highlights, accents |
| Cream | `#FFFDF5` | Page backgrounds |
| Warm Beige | `#F5EBDD` | Cards, sections |

**Typography:** Inter (body) + Playfair Display (headings)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/pri0705/goldenwardrobe.git
cd goldenwardrobe

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will open at `http://localhost:3000`.

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx       # Main navigation bar
│   ├── Footer.tsx       # Site footer
│   ├── ProtectedRoute.tsx
│   ├── ToastContainer.tsx
│   └── AddClothingModal.tsx
├── context/             # React contexts
│   ├── AuthContext.tsx   # Authentication state
│   ├── WardrobeContext.tsx # Wardrobe data management
│   └── ToastContext.tsx  # Toast notifications
├── pages/               # Route pages
│   ├── Home.tsx         # Landing page
│   ├── SignIn.tsx        # Sign in
│   ├── SignUp.tsx        # Sign up
│   ├── ForgotPassword.tsx
│   ├── Dashboard.tsx     # User dashboard
│   ├── Wardrobe.tsx      # Wardrobe management
│   ├── TryOn.tsx         # Virtual try-on workspace
│   ├── Discover.tsx      # Outfit discovery
│   ├── Favorites.tsx     # Saved favorites
│   ├── Profile.tsx       # User profile & settings
│   └── About.tsx         # About page
├── styles/
│   └── globals.css       # Design system & CSS variables
├── types/
│   └── index.ts          # TypeScript type definitions
├── App.tsx               # Root routing component
└── main.tsx              # Entry point
```

## 🛣️ Routes

| Route | Page | Auth Required |
|-------|------|:---:|
| `/` | Home (Landing) | ❌ |
| `/signin` | Sign In | ❌ |
| `/signup` | Sign Up | ❌ |
| `/forgot-password` | Forgot Password | ❌ |
| `/about` | About | ❌ |
| `/dashboard` | Dashboard | ✅ |
| `/wardrobe` | Wardrobe | ✅ |
| `/try-on` | Virtual Try-On | ✅ |
| `/discover` | Discover | ✅ |
| `/favorites` | Favorites | ✅ |
| `/profile` | Profile | ✅ |

## 🛠 Tech Stack

- **React 18** + **TypeScript**
- **Vite 6** — Fast build tool
- **React Router v6** — Client-side routing
- **Framer Motion** — Animations
- **Lucide React** — Beautiful icons
- **CSS Modules** — Scoped styling

## 👩‍💻 Founded by

**Priyanshi Patel**

> Built with a vision to make personal styling more accessible, creative and technology-driven.

---

Made with ♥ by Priyanshi Patel

© 2026 Wardrobe AI. All rights reserved.

# goldenwardrobe
