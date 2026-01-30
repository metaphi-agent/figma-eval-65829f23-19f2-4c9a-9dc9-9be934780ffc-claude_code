# Charts Dashboard

A comprehensive data visualization dashboard built with React, TypeScript, and Recharts.

## Features

- **Multiple Chart Types**: Bar (horizontal, stacked, vertical), Line/Area, Pie, Donut, Radar, Scatter, and Bubble charts
- **Dark/Light Theme**: Toggle between dark and light modes
- **Responsive Design**: 12-column grid layout that adapts to different screen sizes
- **Interactive Charts**: Tooltips and hover effects for data exploration

## Tech Stack

- React 19
- TypeScript
- Tailwind CSS v4
- Recharts
- Vite
- Lucide React Icons

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── charts/          # Chart components
│   └── ui/              # UI components (ChartCard, Legend)
├── context/             # Theme context
├── data/                # Sample chart data
├── App.tsx              # Main dashboard
└── main.tsx             # Entry point
```

## Chart Types

1. **Horizontal Bar Chart** - Comparison of values across categories
2. **Stacked Bar Chart** - Multiple series stacked for total comparison
3. **Vertical Bar Chart** - Standard column chart with value labels
4. **Bar + Line (Composed)** - Combined bar and area chart
5. **Line/Area Chart** - Time series with gradient fills
6. **Radar Chart** - Multi-dimensional data comparison
7. **Pie Chart** - Part-to-whole relationship
8. **Donut Chart** - Pie variant with center value display
9. **Scatter Chart** - Correlation visualization
10. **Bubble Chart** - Scatter with size dimension
