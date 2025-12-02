# 🛒 React Product Dashboard

A modern **React + TypeScript** product dashboard featuring **authentication, global state with Context + Reducers, and real-time product filtering**.
This project follows **production-grade React architecture** using only built-in React tools.

---

![React Product Dashboard](./public/screenshot.png)

---

## 🚀 Tech Stack

* **React 19**
* **TypeScript**
* **React Router v6**
* **Context API**
* **useReducer / useMemo / useEffect / useState**
* **Tailwind CSS**
* **Local Mock API (JSON)**

---

## ✅ Features

### 🔐 Authentication

* Global auth state via `AuthContext`
* Login form with controlled inputs
* Async login simulation via API service
* Protected routes with React Router
* Centralized user typing with TypeScript

### 📦 Products

* Global product state via `ProductContext`
* Centralized reducer in `ProductsReducer`
* API-driven product fetching
* Typed product models
* Optimized list rendering

### 🔍 Filtering

* Controlled search input (`ProductsFilter`)
* Real-time filtering using `useMemo`
* Zero unnecessary re-renders
* Clean parent → child state flow

### ⚡ Performance

* Memoized product filtering
* Memoized product list rendering
* Stable `useEffect` dependencies
* Centralized reducer logic

### 📱 UI & Layout

* Responsive 4-column grid
* Reusable `ProductItem` component
* `Navbar` for navigation
* Clean separation of pages vs components

---

## 🗂️ Project Structure

```
src/
 ├─ components/
 │   ├─ LoginForm.tsx
 │   ├─ Navbar.tsx
 │   ├─ ProductItem.tsx
 │   ├─ ProductsFilter.tsx
 │   └─ ProductsList.tsx
 │
 ├─ context/
 │   ├─ AuthContext.tsx
 │   └─ ProductContext.tsx
 │
 ├─ data/
 │   └─ Users.json
 │
 ├─ pages/
 │   └─ Login.tsx
 │
 ├─ reducers/
 │   └─ ProductsReducer.tsx
 │
 ├─ router/
 │   ├─ constants.ts
 │   └─ routes.tsx
 │
 ├─ services/
 │   └─ api.ts
 │
 ├─ types/
 │   ├─ Auth.ts
 │   ├─ Products.ts
 │   └─ Router.ts
 │
 ├─ App.tsx
 └─ main.tsx
```

---

## 🧠 State Architecture Overview

### 🔐 Auth Flow

```
LoginForm
   ↓
AuthContext.login()
   ↓
API validation
   ↓
Auth state updated globally
   ↓
Protected routes unlocked
```

---

### 📦 Products Flow

```
ProductsList mounts
   ↓
getProducts()
   ↓
API fetch
   ↓
dispatch({ type: "SET_PRODUCTS" })
   ↓
ProductsReducer updates state
   ↓
Global ProductContext updates
   ↓
useMemo filters data
   ↓
Products render in grid
```

---

## 🛠️ Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open:

```
http://localhost:3000
```

---

## 🔑 Test Login Credentials

From `src/data/Users.json`:

```
Username: admin
Password: admin
```

(Adjust based on your JSON data.)

---

## 🧪 Available Scripts

```bash
npm run dev     # Start development server
npm run build   # Build for production
npm run preview # Preview production build
```

---

## ⚠️ Known Behaviors

* Editing Context files may trigger **full page reload** due to HMR limitations.
* Authentication is **simulated** using local JSON + API service.
* Product data is fetched from the local/mock API layer.
* Filtering is done **client-side** using `useMemo`.

---

## 🎯 Learning Objectives

This project demonstrates:

* ✅ Proper global state management with **useContext + useReducer**
* ✅ Clean separation of concerns
* ✅ Typed API and models with TypeScript
* ✅ Safe async handling in React
* ✅ Memoization for performance
* ✅ Controlled inputs and derived state
* ✅ Modern React Router architecture

---

## 🧑‍💻 Author

Built as part of a **mid-level React architecture challenge** focused on real-world production patterns.
