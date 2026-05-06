# 💎 Smart Personal Finance Tracker

A premium, full-stack personal finance management platform designed for the modern era. Featuring a futuristic glassmorphism UI, real-time analytics, and secure OTP-based authentication.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19-blue)
![Node](https://img.shields.io/badge/Node-v20-green)
![Supabase](https://img.shields.io/badge/Auth-Supabase-emerald)

---

## ✨ Features

- **🔐 Premium Auth**: Secure Email & Phone OTP authentication using Supabase.
- **📊 Interactive Analytics**: Beautiful charts and insights powered by Recharts.
- **💰 Budget Management**: Set, track, and optimize your spending goals.
- **🚀 Onboarding Flow**: Futuristic multi-step user setup experience.
- **🌗 Theme Engine**: Dynamic theme switching (Midnight, Ocean, Neon, Glass, Minimal).
- **🛡️ Secure API**: Protected routes with Supabase JWT verification on the backend.

---

## 🛠️ Tech Stack

**Frontend:**
- React 19 (Vite)
- Framer Motion (Animations)
- Lucide React (Icons)
- Tailwind CSS 4 (Styling)
- Supabase Client (Auth)

**Backend:**
- Node.js & Express
- MongoDB (Database)
- Mongoose (ORM)
- Supabase Admin SDK (Security)

---

## 📂 Project Structure

```text
Smart_Personal_Finance_Tracker/
├── frontend/               # React + Vite Application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # Auth & Theme State
│   │   ├── pages/          # Full page views
│   │   └── utils/          # Helpers & API Config
│   └── public/             # Static assets
├── backend/                # Node.js + Express API
│   ├── controllers/        # Business logic
│   ├── middleware/         # Auth & validation
│   ├── models/             # Mongoose schemas
│   └── routes/             # API endpoints
├── .gitignore              # Root Git configuration
├── .env.example            # Environment template
└── README.md               # Documentation
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account
- Supabase project

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/smart-finance-tracker.git
   cd smart-finance-tracker
   ```

2. **Setup Backend:**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Fill in your variables in .env
   npm run dev
   ```

3. **Setup Frontend:**
   ```bash
   cd ../frontend
   npm install
   cp .env.example .env
   # Fill in your variables in .env
   npm run dev
   ```

---

## 🔐 Environment Setup

**Backend (.env):**
- `MONGO_URI`: Your MongoDB connection string.
- `SUPABASE_URL`: Your Supabase Project URL.
- `SUPABASE_ANON_KEY`: Your Supabase Anon/Public Key.

**Frontend (.env):**
- `VITE_SUPABASE_URL`: Your Supabase Project URL.
- `VITE_SUPABASE_ANON_KEY`: Your Supabase Anon/Public Key.

---

## 🛡️ Security

This project uses **Supabase Auth** for production-grade security. All backend routes are protected via a middleware that verifies the Supabase JWT sent in the `Authorization` header.

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

Designed with ❤️ by [Aditya Choubey](https://github.com/adityachoubey)
