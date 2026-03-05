# Logistics & Inventory Management Template - Frontend

[![Portfolio](https://img.shields.io/badge/Portfolio-BraynerG.vercel.app-blue?style=flat-square)](https://BraynerG.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-BraynerG-black?style=flat-square&logo=github)](https://github.com/BraynerG)

A modern, high-performance frontend template designed for **Logistics and Inventory Management** systems. Built with **React 19**, **Vite**, and **Tailwind CSS**, this is a highly adaptable boilerplate for businesses requiring robust tracking, warehousing, and SaaS logistics solutions.

## 🚀 Vision & Key Features

This template is designed to be adapted to different logistics business models (3PL, Distribution, E-commerce Warehousing) with a premium user experience.

- **Adaptable Logistics Dashboard:** Modular interface to monitor inventory levels, trip statuses, and fleet availability.
- **Dynamic Monitoring:** Implemented with **Framer Motion** for real-time visual feedback and smooth transitions.
- **Inventory & Order Management:** Ready-to-use forms and tables for SKU management, stock movements, and order fulfillment.
- **Admin Control Center:** Secure management interface with client-side validation using **Zod** and **React Hook Form**.
- **Responsive Industrial Design:** Mobile-first approach ensuring operators can manage logistics from the warehouse floor or the office.

## 🛠️ Tech Stack

- **Core:** [React 19](https://react.dev/), [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **State & API:** [Apollo Client](https://www.apollographql.com/docs/react/) (GraphQL integration for complex data relations)
- **Validation:** [Zod](https://zod.dev/), [React Hook Form](https://react-hook-form.com/)
- **UI Components:** [Radix UI](https://www.radix-ui.com/), [Lucide React](https://lucide.dev/)
- **Animation:** Framer Motion

## 📁 Template Structure

```text
src/
├── components/     # Modular UI units (Inventory Cards, Status Badges, etc.)
├── hooks/          # Custom hooks for Logistics API (Trip tracking, Stock levels)
├── layouts/        # Dashboard and Admin layouts
├── pages/          # Logistics views (Inventory, Drivers, Vehicles, Trips)
├── types/          # Business logic TypeScript definitions
└── utils/          # Validation schemas & formatting utilities
```

## ⚙️ Development Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [npm](https://www.npmjs.com/)

### Installation
```bash
# Clone the repository
git clone https://github.com/BraynerG/Logistic.git

# Navigate to the project directory
cd Frontal

# Install dependencies
npm install
```

### Running Locally
```bash
# Start development server
npm run dev
```

---
*Developed by [BraynerG](https://BraynerG.vercel.app)*
