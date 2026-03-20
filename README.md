# Personal Wealth Tracker

A sleek, real-time client-side personal finance manager built focusing on pristine user experience, fast performance, and a robust frontend architecture.

## Overview
This application solves the need for managing personal finances through manual entry and rich data visualization.
All data is securely saved to your browser's local storage so it persists between sessions. 
Calculations and state management happen immediately on the frontend without server round-trips.

## Core Features
1. **Dynamic Dashboards:** See Total Income, Total Expenses, and Net Balance update live.
2. **Transaction Form:** Robust validation prevents empty submissions or erroneous numeric formats.
3. **Data Visualization:** A beautiful Recharts Donut chart breaks down your expenses by category.
4. **History Log:** View, edit, and delete current transactions quickly.
5. **Theme Engine:** Fully responsive with a custom CSS variable dark mode engine built in.

## Tech Stack
* **Framework:** React + Vite (Selected for lightning fast HMR and minimal scaffolding boilerplate)
* **Styling:** Vanilla CSS (Selected to demonstrate firm mastery of modern layout techniques like CSS Grid, CSS Variables, and Glassmorphism without leaning on a utility library like Tailwind).
* **State Management:** React Context API (Ideal for an app of this scope to manage global transactions without Redux boilerplate).
* **Data Visualization:** Recharts (React-native, highly responsive SVG charting library).
* **Icons:** `lucide-react` for premium, clean SVG icons.

## Setup Instructions
1. Ensure you have Node.js installed.
2. Clone this repository.
3. Run `npm install` to install dependencies.
4. Run `npm run dev` to start the local development server.
5. Open `http://localhost:5173/` in your browser.

## Trade-offs & Future Improvements
* **Persistence Limit:** Currently, the app uses `localStorage` which is limited to 5MB. In a production setting, this should stream directly to a backend Database (e.g. Supabase or Firebase).
* **Charts Scale:** If tracking thousands of transactions, client-side `.reduce` and `.filter` in the Render cycle will start to bottleneck. This could be improved using `useMemo` for heavy chart aggregations.
