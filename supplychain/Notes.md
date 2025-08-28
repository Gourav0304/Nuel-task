# NOTES

## Key Decisions

- **Framework**: Built the dashboard with **React + TypeScript** for component modularity and type safety.
- **Styling**: Used **TailwindCSS** for rapid UI development and consistent design system.
- **Data Source**: Simulated product data (name, stock, demand, warehouse, date) instead of connecting to a live backend to focus on frontend logic.
- **Charts**: Chose **Chart.js** for plotting demand vs. stock availability, as it offers simplicity and responsive visuals.
- **Search & Filters**: Implemented search (by product name) and filters (by warehouse and status) directly in state, avoiding heavy external state libraries.
- **KPIs**: Displayed summary cards (e.g., total stock, demand, warehouse counts) to provide a quick snapshot of data.

## Trade-offs

- **Static Data**: Hardcoded product dataset makes it easy to iterate on UI but doesn’t reflect real-time scenarios.
- **Local State Only**: Simple `useState` logic works for this scale, but doesn’t scale well if the dashboard grows or data comes from multiple sources.
- **Basic Visualizations**: Chart.js line/bar charts provide clarity but lack advanced interactions like drill-downs.
- **Limited Responsiveness Testing**: Designed primarily for desktop, mobile experience could be refined.

## Future Improvements

- **Real API Integration**: Connect to a backend (GraphQL/REST) for dynamic product and warehouse data.
- **Persistence**: Save applied filters, search terms, and chart preferences in local storage or backend for user personalization.
- **Global State Management**: Use Redux/Zustand/Recoil for managing filters, KPIs, and chart data across components.
- **Advanced Analytics**: Add forecasting (e.g., demand trends over time) or anomaly detection.
- **Interactive Charts**: Support tooltips with richer info, filtering by clicking chart segments, and exporting data.
- **Responsive Design Polish**: Improve mobile/tablet layouts with more adaptive grid and stacked components.
- **Testing**: Add unit tests for components and integration tests for filtering/search behavior.

---

This version demonstrates the **core dashboard capabilities** (KPIs, search, filters, and demand vs stock visualization). With more time, the focus would shift toward **real-time data, persistence, and scalability**.
