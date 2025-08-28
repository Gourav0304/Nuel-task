# Smart Dashboard Project

This project is a real-time, responsive dashboard built with a Node.js backend (GraphQL API) and a React frontend. The backend serves product and telemetry data via GraphQL, while the frontend visualizes the data using charts and KPIs.

## Prerequisites

Before getting started, make sure you have [Node.js](https://nodejs.org/) installed.

### Install pnpm (if not already installed)

    npm install -g pnpm

## Backend Setup (API)

Navigate to the backend folder:

    cd api

Install dependencies:

    pnpm install

Build the project:

    pnpm build

Start the server:

    pnpm start

The backend GraphQL server will run on **http://localhost:4000** by default.

## Frontend Setup (Client)

Navigate to the frontend folder:

    cd client

Install dependencies:

    pnpm install

Create a `.env` file by copying `.env.example`:

    cp .env.example .env

Start the development server:

    pnpm run dev

The frontend app will run on `http://localhost:5173` by default.

## Environment Variables

A sample `.env.example` file is provided in the `client/` folder:

    VITE_API_URL=http://localhost:4000

This URL points to the GraphQL backend, which runs on port **4000** by default.

## Project Structure

```
/api    -> Backend GraphQL server
/client -> React frontend with dashboard and charts
```

## Features

- GraphQL API for product and telemetry data
- React dashboard with:
  - KPI cards
  - Line charts (Chart.js)
  - Real-time data updates
- Fully responsive design

## Scripts

### Backend

    pnpm build    # Build the backend
    pnpm start    # Start the backend server

### Frontend

    pnpm run dev  # Start the frontend in development mode

## Notes

- Ensure both backend and frontend servers are running simultaneously for full functionality.
- Use `pnpm install -g pnpm` if `pnpm` is not available globally.
- The GraphQL backend runs on port **4000** by default.
