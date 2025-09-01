# Payroll Dashboard - Worksy

A modern, minimalist payroll management dashboard built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Modern Design**: Clean, intuitive interface following current UX best practices
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Interactive Charts**: Payroll cost analysis with detailed breakdowns
- **Real-time Metrics**: Employee count, payroll amounts, and key performance indicators
- **Task Management**: Built-in todo system for HR tasks and approvals
- **Benefits Tracking**: EPF, ESI, and TDS management
- **User Management**: Employee summary and detailed views

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Utilities**: clsx, class-variance-authority

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx           # Main dashboard page
│   └── globals.css        # Global styles
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx    # Navigation sidebar
│   │   └── Header.tsx     # Top header with search and user info
│   └── dashboard/
│       ├── MetricsCards.tsx    # Key metrics display
│       ├── BenefitsSection.tsx # EPF, ESI, TDS section
│       ├── EmployeeSummary.tsx # Employee statistics
│       ├── TodoSection.tsx     # Task management
│       └── PayrollChart.tsx    # Cost analysis chart
└── lib/
    └── utils.ts           # Utility functions
```

## Key Components

### Dashboard Layout
- **Sidebar Navigation**: Full navigation with icons and hover effects
- **Header**: Search functionality, user profile, and company selection
- **Main Content**: Grid-based layout with responsive breakpoints

### Data Visualization
- **Metrics Cards**: Displays key payroll information
- **Interactive Chart**: Monthly payroll cost breakdown with hover states
- **Employee Summary**: Visual representation of active employees

### UX Features
- **Hover States**: Interactive elements with smooth transitions
- **Status Indicators**: Color-coded badges for different states
- **Responsive Design**: Mobile-first approach with progressive enhancement
- **Accessibility**: Semantic HTML and proper ARIA labels

## Customization

The dashboard is built with modularity in mind. Key customization points:

- **Colors**: Modify Tailwind config or component-level classes
- **Layout**: Adjust grid layouts in the main page component
- **Data**: Replace mock data with real API calls
- **Charts**: Customize chart types and styling via Recharts props

## Performance

- **Code Splitting**: Automatic with Next.js App Router
- **Optimized Bundling**: Tree-shaking for minimal bundle sizes
- **Image Optimization**: Next.js Image component where applicable
- **CSS Optimization**: Tailwind's purging removes unused styles

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Modern mobile browsers

---

Built with ❤️ for modern payroll management