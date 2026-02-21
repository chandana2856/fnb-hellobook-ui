# HelloBooks – Food & Beverage Frontend Customization

This project is a frontend customization of the HelloBooks accounting MVP,
tailored specifically for the **Food & Beverage (Restaurant)** industry.

The goal is to demonstrate how a generic accounting product can be adapted
through industry-specific UI, workflows, and AI-driven insights.

---

## 🚀 Project Scope

This is **not** a full accounting system implementation.

The focus is on:

- Frontend UI customization
- Industry-specific dashboards and reports
- Mocked AI integration points
- Clean, scalable component structure

Backend logic, real accounting data, and AI models are intentionally mocked.

---

## 🏗️ What’s Implemented

### 1. Food & Beverage Dashboard

- Daily sales
- Order count
- Top-selling dish
- Net profit
- Weekly sales visualization
- AI insights panel (mocked)

### 2. Restaurant-Focused Reports

- Daily Sales Summary
- Top Selling Dishes
- Peak Hour Analysis
- GST Summary
- Wastage Report

Reports are reorganized to be **owner-friendly and operational**, rather than purely accounting-centric.

### 3. AI Insights (Mocked)

- Predictive sales trends
- Inventory risk alerts
- Profitability insights

AI outputs are represented as UI components to show
how intelligence can be layered on top of core accounting data.

---

## 🛠️ Tech Stack

- React (Vite)
- Tailwind CSS
- react-icons
- JavaScript

No external charting or UI libraries were used.

---

## 📁 Project Structure

```text
src/
 ├── components/
 │    ├── DashboardCards.jsx
 │    ├── SalesChart.jsx
 │    ├── AIInsights.jsx
 │
 ├── pages/
 │    ├── Dashboard.jsx
 │    ├── Reports.jsx
 │
 ├── App.jsx
 └── main.jsx

```

### Running the Project

npm install
npm run dev
Open: http://localhost:5173

```

### Design Approach
- Start from the existing HelloBooks MVP
- Identify gaps for Food & Beverage businesses
- Redesign UI around daily operations and decision-making
- Introduce AI at insight and automation touchpoints
->Keep implementation lightweight and frontend-focused
```

### Notes

- All data is mocked for demonstration purposes
- AI features are conceptual UI representations
- The implementation is intended as a design and frontend prototype
