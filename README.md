# Campaign Performance Dashboard

A modern, production-ready Next.js dashboard for tracking cross-channel campaign KPIs and performance metrics. Built with server-side rendering for optimal performance and SEO.

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router) + TypeScript
- **UI Components**: Shadcn UI (Radix UI + Tailwind CSS)
- **Data Grid**: AG Grid React
- **HTTP Client**: Axios with custom interceptors
- **Notifications**: Sonner (Toast notifications)
- **Styling**: Tailwind CSS v4 with custom animations
- **Icons**: Lucide React

## 📋 Features

- **Server-Side Rendering**: All pages are server-rendered for optimal performance
- **Campaign Dashboard**: Overview of campaign performance metrics
- **Campaign List**: Browse and filter campaigns
- **Campaign Details**: Detailed view with insights and analytics
- **Error Handling**: Global error handling with toast notifications
- **Responsive Design**: Mobile-first, fully responsive layout
- **Type-Safe API**: Auto-generated TypeScript types from OpenAPI schema

## 🛠️ Getting Started

### Prerequisites

- Node.js 20+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the dashboard.

### Available Scripts

```bash
# Development
npm run dev          # Start development server with hot reload

# Production
npm run build        # Create optimized production build
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint for code quality checks

## 📁 Project Structure

```
campain-dashboard/
├── app/                      # Next.js App Router pages
│   ├── (dashboard)/         # Dashboard layout group
│   │   ├── campaigns/       # Campaign pages
│   │   │   └── [id]/       # Dynamic campaign detail page
│   │   ├── dashboard/       # Main dashboard page
│   │   └── layout.tsx       # Dashboard layout with sidebar
│   ├── layout.tsx           # Root layout
│   ├── globals.css          # Global styles
│   └── page.tsx             # Home page (redirects to dashboard)
├── components/              # React components
│   ├── campaigns/          # Campaign-specific components
│   ├── layout/             # Layout components (Sidebar, etc.)
│   ├── providers/          # Context providers
│   └── ui/                 # Reusable UI components (Shadcn)
├── hooks/                   # Custom React hooks
├── lib/                     # Utility functions
├── services/               # API services and generated types
│   ├── generated/          # Auto-generated from OpenAPI
│   └── api-client.ts       # Axios instance configuration
├── types/                   # TypeScript type definitions
└── public/                  # Static assets
```

## 🔌 API Integration

The dashboard connects to the Mixo backend API:
- **Base URL**: `https://mixo-fe-backend-task.vercel.app`

## 🎨 UI Components

This project uses [Shadcn UI](https://ui.shadcn.com/), a collection of re-usable components built with Radix UI and Tailwind CSS. Components are located in `components/ui/` and can be customized as needed.

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub/GitLab
2. Import the project in [Vercel](https://vercel.com)
3. Configure environment variables (if needed):
   - `NEXT_PUBLIC_API_BASE` - API base URL (optional)
4. Deploy! Vercel will automatically detect Next.js and use the correct build settings

### Manual Deployment

```bash
# Build the application
npm run build

# Start the production server
npm run start
```

The application will be available on port 3000 by default.

## 🧪 Development Guidelines

### Adding New Pages

Pages are automatically routed based on the file structure in the `app/` directory. Server components are used by default for optimal performance.

### Adding New Components

UI components should be added to `components/ui/` following the Shadcn UI pattern. Use the Shadcn CLI to add new components:

```bash
npx shadcn@latest add [component-name]
```

### Error Handling

API errors are automatically caught by the Axios interceptor and can be displayed using the toast notification system via the `ErrorToast` component.

## 📄 License

This project is private and proprietary.

## 🤝 Contributing

This is a private project. For questions or issues, please contact the development team.
