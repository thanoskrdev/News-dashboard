# News Dashboard

A modern, responsive news dashboard built with **React, TypeScript, Tailwind CSS, and shadcn/ui**. The application brings sports news and other interests together in a clean dashboard with intuitive navigation and a responsive layout.

## Screenshots

### Dashboard Overview
![Dashboard Overview](./screenshots/dashboard-overview.png)

### Popover(Collapsed Sidebar)
![Collapsed-SideBar(popover)](./screenshots/collapsed-sidebar-popover.png)

### Football News(Collapsed Sidebar)
![Football News(Collapsed SideBar)](./screenshots/collapsed-sidebar.png)

## Features

- **Dashboard Overview** – A central page for navigating the application.
- **Sports News** – Dedicated news sections for Football, Basketball, and Tennis.
- **Gaming** – A dedicated section for gaming-related content.
- **Weather** – A weather section accessible from the sidebar.
- **Collapsible Sidebar** – Expandable and collapsible navigation with popover menus when collapsed.
- **Dark and Light Mode** – Theme switching for different viewing preferences.
- **Responsive Layout** – Designed to work across different screen sizes.
- **News API Integration** – Fetches news articles from NewsAPI.
- **Loading and Error States** – User-friendly feedback while content loads or when requests fail.

## Technologies Used

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- Lucide React
- NewsAPI

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR-USERNAME/news-dashboard.git
   ```

2. Navigate into the project directory:

   ```bash
   cd news-dashboard
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root and add your NewsAPI key:

   ```env
   VITE_NEWS_API_KEY=your_api_key_here
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL displayed in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint |

## Environment Variables

The application requires a NewsAPI key.

| Variable | Description |
|---|---|
| `VITE_NEWS_API_KEY` | Your NewsAPI key |

Create your own API key through [NewsAPI](https://newsapi.org/).

**Note:** Vite environment variables prefixed with `VITE_` are exposed to the browser. For production deployments, use a backend API proxy to protect your API key.

## Project Structure

```text
React-ts-shadcn/
├── public/
├── screenshots/
├── src/
│   ├── components/
│   ├── lib/
│   ├── modules/
│   └── ...
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```


## Notes

This project is under active development. Features and folder structure may change.
