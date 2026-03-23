# 88WT Personal Wealth Tracker

A distinctly premium, real-time client-side personal finance manager engineered for pristine user experience, ultra-fast performance, and a robust frontend architecture.

## Overview
This application solves the need for instantly gratifying, frictionless personal finance tracking. 
All data is securely persisted to your browser's local storage so it remains between sessions. Calculations, search filtering, and state management happen instantly on the frontend using React Context without any server round-trips.

## 🚀 Core Features & Enhancements

### 1. Dynamic Financial Dashboards
- **Animated Number Counters:** Total Income, Total Expenses, and Net Balance scale up or down smoothly using a custom-built native `requestAnimationFrame` React hook, providing an incredibly polished, native feel.
- **Budget Tracking:** Set a monthly budget goal. The responsive, animated progress bar intelligently shifts from a cool Indigo to a high-alert Crimson Red when your expenses breach 100% of your limits.

### 2. Transaction Management
- **Slide-Over Modal:** Adding or editing a transaction gracefully slides a glassmorphic overlay over the grid layout, massively reducing cognitive overhead.
- **Robust Validation:** Prevents empty submissions or erroneous numeric string formats effortlessly.

### 3. Real-time Search & Filtering
- A highly responsive Transaction Filter component allows users to instantly search via string match, or isolate data by Type (Income/Expense) and Category.
- **Context-Level Subscriptions:** The filter logic executes deep inside `TransactionContext`, seamlessly and simultaneously updating the History List, Summary Cards, and Donut Chart live while you type.

### 4. Dedicated Mobile Architecture
A massive structural upgrade yielding a true native-app experience for mobile users. Instead of relying on CSS to awkwardly wrap the desktop UI, the application dynamically swaps the entire DOM to an iOS-style shell when viewed on a device narrower than 768px.
- **Smart Native Detection:** Leverages `window.matchMedia` mapped to a custom `useMediaQuery` hook to mathematically determine the physical layout threshold.
- **Discrete App Routing:** The mobile interface features a glassmorphic bottom navigation bar, allowing users to effortlessly thumb through independent 'Home' and 'History' workspaces without frantic scrolling.
- **Full-Screen Bottom Sheets:** Triggering the "Add Transaction" interface launches a full-screen, visually animated bottom-sheet overlay perfectly tailored for one-handed operation.

## 💻 Tech Stack
* **Framework:** React + Vite (Selected for lightning-fast HMR and minimal scaffolding boilerplate).
* **Styling:** Vanilla CSS (Showcasing a firm mastery of modern layout techniques like CSS Grid, CSS Variables, and Glassmorphism without leaning on a utility library like Tailwind).
* **State Management:** React Context API (Ideal for an app of this scope to manage global transactions and filters without Redux bloat).
* **Data Visualization:** Recharts (React-native, highly responsive SVG charting library).
* **Branding & Icons:** Completely custom 88WT SVG vector branding & `lucide-react` for crisp layout iconography.

## ⚙️ Setup Instructions
1. Ensure you have Node.js installed.
2. Clone this repository.
3. Run `npm install` to install dependencies.
4. Run `npm run dev` to start the local development server.
5. Open `http://localhost:5173/` in your browser.

## 📈 Trade-offs & Future Architectures
* **Persistence Limit:** Currently, the app utilizes `localStorage` which is capped by the browser. In a production V4 setting, data logic should be separated to a Backend-as-a-Service (e.g., Supabase or Firebase) to sync across all user devices.
* **Component Scaling:** If tracking thousands of transactions, client-side `.reduce` arrays in the main Render cycle will begin to bottleneck. This has been preemptively organized so heavy aggregations can easily be wrapped in `useMemo` hooks.
