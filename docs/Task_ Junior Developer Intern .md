## **Task 1: The "Real-Time Crypto & Market Pulse" Dashboard**

**Objective:** Build a functional, single-page dashboard that fetches and displays live market data, allowing users to track and filter assets in real-time.

### **User Stories**

* **Live Feed:** As a user, I want to see a list of the top 10 cryptocurrencies (or stocks) with their current price, 24h change (%), and market cap.  
* **Search & Filter:** I want to search for a specific asset by name or symbol.  
* **Personal Watchlist:** I want to "star" or "bookmark" specific assets to save them to a persistent watchlist.  
* **Detail View:** Clicking an asset should show more details (e.g., high/low price in 24h) in a modal or side panel.  
* **Refresh Mechanism:** I want a "Refresh" button that updates the data without reloading the whole page.

###  **Technical Constraints**

* **API:** Use a public API like [CoinGecko](https://www.coingecko.com/en/api) or [CryptoCompare](https://min-api.cryptocompare.com/).  
* **State Management:** Use a modern state management solution (e.g., React Context, Redux, or Vuex).  
* **Persistence:** The "Watchlist" must persist even after the browser is refreshed (e.g., using **LocalStorage**).  
* **Styling:** Must be fully responsive and include a **Dark Mode** toggle.

### **What we are looking for:**

1. **Error Handling:** How does the app behave if the API limit is reached or the user is offline?  
2. **Performance:** Are you making unnecessary API calls or re-rendering components too often?  
3. **Code Cleanliness:** Are your API calls abstracted into a separate service/utility file?

---

## **Task 2: The "Personal Wealth & Expense Tracker"**

**Objective:** Create a client-side application that helps users manage their personal finances through manual entry and visual data breakdown.

### **User Stories**

* **Transaction Entry:** As a user, I want to add a transaction with a **Title, Amount, Category** (e.g., Food, Rent, Salary), and **Type** (Income or Expense).  
* **Financial Summary:** I want to see three clear cards at the top showing: **Total Income**, **Total Expenses**, and the **Net Balance**.  
* **Data Visualization:** I want to see a Pie Chart or Bar Chart that breaks down my 2 expenses by category.  
* **History Log:** I want to see a list of my recent transactions, with the ability to delete or edit an entry.  
* **Empty State:** If I haven't added any data yet, I should see a friendly "Get started by adding your first transaction" message.

### **Technical Constraints**

* **Math Logic:** All calculations (totals, percentages for charts) must be handled accurately on the frontend.  
* **Charts:** Use a charting library like **Chart.js, Recharts, or ApexCharts**.  
* **Validation:** Prevent users from submitting empty fields or non-numeric amounts.  
* **Storage:** Use **IndexedDB** or **LocalStorage** to store the transaction history.

### **What we are looking for:**

1. **Precision:** How do you handle decimal points and currency formatting? (e.g., Rs10.00Rs vs Rs10Rs).  
2. **UX Polish:** Does the chart update instantly when a new transaction is added?  
3. **Edge Cases:** What happens if the user enters an extremely large number? Does the UI break?

**Choose Your Task**

Please complete **either** Task 1 (Real-Time Dashboard) **or** Task 2 (Wealth Tracker). We value quality and clean architecture over completing both.

**Submission Deliverables**

Regardless of the task you choose, please provide the following:

1. **Source Code:** A link to a public **GitHub repository**.  
2. **Live Demo Link:** A hosted version of the app (e.g., using **Vercel, Netlify, or GitHub Pages**) so we can interact with it immediately.  
3. **Documentation (README.md):** A brief file in your repository including:  
   * **Tech Stack:** A list of the libraries/frameworks you used and *why* you chose them.  
   * **Setup Instructions:** Clear steps on how to run the project locally.  
   * **Trade-offs:** Mention any shortcuts you took or what you would improve if you had more time

4. **Short Video (Optional):** A 1–2 minute screen recording (using Loom or similar) walking through the core features and highlighting a specific part of the code you are proud of.

If any doubts, feel free to call

Brito jaison : 6238260864