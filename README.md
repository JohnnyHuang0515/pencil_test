# Lunaris Dashboard

A modern Mars rover operations dashboard built with Next.js, React, TypeScript, and Tailwind CSS v4.

## Features

- **Modern Stack**: Built with Next.js 16, React 19, and TypeScript
- **Tailwind CSS v4**: Latest version with CSS variables and modern design system
- **Responsive Design**: Fully responsive layout that works on all screen sizes
- **Dark Mode Support**: Automatic dark mode support using CSS variables
- **Custom Fonts**: JetBrains Mono and Geist fonts via Google Fonts
- **Material Symbols**: Rounded icon font for consistent iconography

## Tech Stack

- **Framework**: Next.js 16.0.1
- **UI Library**: React 19.2.0
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **Fonts**: JetBrains Mono, Geist, Material Symbols Rounded

## Project Structure

```
lunaris-dashboard/
├── app/
│   ├── globals.css         # Global styles and CSS variables
│   ├── layout.tsx          # Root layout with font configuration
│   └── page.tsx            # Main dashboard page
├── components/
│   ├── Sidebar.tsx         # Navigation sidebar component
│   ├── StatTile.tsx        # Statistics tile component
│   └── RoversTable.tsx     # Rovers data table component
├── public/                 # Static assets
├── package.json
├── tsconfig.json
├── next.config.ts
└── postcss.config.mjs
```

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd lunaris-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Design System

The dashboard uses a comprehensive design system with CSS variables for consistent theming:

### Color Variables
- Primary: `#FF8400` (Orange)
- Background: `#111111` (Dark) / `#F2F3F0` (Light)
- Foreground: `#FFFFFF` (Dark) / `#111111` (Light)
- Border: `#2E2E2E` (Dark) / `#CBCCC9` (Light)

### Typography
- Primary Font: JetBrains Mono (for headings and data)
- Secondary Font: Geist (for body text)

### Icons
- Material Symbols Rounded (weight: 100)

## Components

### Sidebar
Navigation component with:
- Logo and branding
- Operations section (Dashboard, Missions, Fleet status)
- Management section (Rentals, Billing, Settings)
- User account info

### StatTile
Reusable statistics card displaying:
- Title
- Value
- Change indicator with color coding

### RoversTable
Data table showing:
- Rover ID
- Status badge
- Location
- Mission
- Action button

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

MIT

## Author

Built with Cursor AI and Next.js
