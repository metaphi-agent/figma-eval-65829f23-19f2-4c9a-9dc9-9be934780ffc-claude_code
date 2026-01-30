# Charts Dashboard

A production-ready React dashboard showcasing various chart types including Bar, Line, Area, Pie/Donut, Radar, and Scatter charts. Built from Figma designs using modern web technologies.

## 🚀 Features

- **Multiple Chart Types**: Bar, Line, Area, Pie/Donut, Radar, and Scatter charts
- **Responsive Design**: Fully responsive grid layout that adapts to different screen sizes
- **Dark Theme**: Professional dark theme with beautiful shadows and gradients
- **Interactive Charts**: Built with Recharts for smooth interactions
- **Modern Stack**: React 19, Vite 6, Tailwind CSS v4, TypeScript

## 📊 Chart Types

- **Bar Chart**: Horizontal bar charts with dual series comparison
- **Line Chart**: Time-series line charts with multiple data series
- **Area Chart**: Area charts with gradient fills
- **Pie/Donut Chart**: Donut charts with center values and legends
- **Radar Chart**: Spider/radar charts for multi-dimensional data
- **Scatter Chart**: Bubble scatter plots with varying sizes
- **Composed Chart**: Combined bar and line charts

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite 6** - Build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework
- **Recharts** - Charting library
- **TypeScript** - Type safety

## 📦 Installation

```bash
npm install
```

## 🏃 Development

```bash
npm run dev
```

Visit `http://localhost:5173` to view the app in development mode.

## 🏗️ Build

```bash
npm run build
```

Generates optimized production build in the `dist/` directory.

## 📁 Project Structure

```
src/
├── components/
│   ├── ChartCard.tsx           # Reusable card wrapper
│   ├── BarChartComponent.tsx   # Horizontal bar chart
│   ├── LineChartComponent.tsx  # Line chart
│   ├── AreaChartComponent.tsx  # Area chart
│   ├── DonutChartComponent.tsx # Donut/pie chart
│   ├── RadarChartComponent.tsx # Radar chart
│   ├── ScatterChartComponent.tsx # Scatter plot
│   └── ComposedChartComponent.tsx # Bar + Line chart
├── App.tsx                      # Main app component
├── main.tsx                     # App entry point
└── index.css                    # Global styles + design tokens
```

## 🎨 Design Tokens

Color palette extracted from Figma:
- Background: `#191C27`
- Card: `#393D52`
- Blue: `#6B7FEE`
- Green: `#4ECDC4`
- Orange: `#F2A365`

## 🌐 Figma Source

This project was converted from a Figma design: [Charts - Line chart / Bar chart / Pie chart / Donut / Radar / Scatter / Bubble / Radial](https://www.figma.com/design/96DCv4npJucpXV4leTmPZp/Charts---Line-chart-%5C-Bar-chart-%5C-Pie-chart-%5C-Donut-%5C-Radar-%5C-Scatter-cahrt-%5C-Buble-%5C-Radial--Community-)

## 📄 License

MIT
