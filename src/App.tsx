import { ThemeProvider, useTheme } from './context/ThemeContext';
import {
  HorizontalBarChart,
  StackedBarChart,
  VerticalBarChart,
  BarLineChart,
  LineAreaChart,
  RadarChartComponent,
  DiamondRadarChart,
  PieDonutChart,
  ScatterBubbleChart,
  SmallScatterChart,
} from './components/charts';
import {
  horizontalBarData,
  stackedBarData,
  verticalBarData,
  barLineData,
  lineAreaData,
  radarData,
  pieData,
  donutData,
  scatterData,
  smallScatterData,
  diamondRadarData,
  diamondRadarSimpleData,
} from './data/chartData';
import { Moon, Sun } from 'lucide-react';

function Dashboard() {
  const { theme, toggleTheme, colors } = useTheme();

  return (
    <div
      className="min-h-screen p-4 md:p-6 transition-colors duration-300"
      style={{ backgroundColor: colors.background }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1
          className="text-2xl font-semibold"
          style={{ color: colors.text }}
        >
          Charts Dashboard
        </h1>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg transition-colors hover:opacity-80"
          style={{
            backgroundColor: colors.card,
            color: colors.text,
          }}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      {/* Dashboard Grid - Matching Figma Layout */}
      <div className="grid grid-cols-12 gap-4 md:gap-5">
        {/* Row 1: Horizontal Bar | Stacked Bar | Bar&Line | Diamond Radar */}
        <div className="col-span-12 md:col-span-3 lg:col-span-2 row-span-2">
          <HorizontalBarChart
            data={horizontalBarData}
            title="Bar"
            className="h-[520px]"
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <StackedBarChart
            data={stackedBarData}
            title="Bar"
            className="h-[250px]"
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <BarLineChart
            data={barLineData}
            title="Bar&Line"
            className="h-[250px]"
          />
        </div>

        <div className="col-span-12 md:col-span-3 lg:col-span-2">
          <DiamondRadarChart
            data={diamondRadarData}
            title="Radar"
            showMultipleSeries={true}
            className="h-[250px]"
          />
        </div>

        {/* Row 2: Hexagon Radar | Line/Area | Diamond Radar */}
        <div className="col-span-12 md:col-span-4 lg:col-span-4">
          <RadarChartComponent
            data={radarData}
            title="Radar"
            className="h-[260px]"
          />
        </div>

        <div className="col-span-12 md:col-span-5 lg:col-span-4">
          <LineAreaChart
            data={lineAreaData}
            title="Line"
            className="h-[260px]"
          />
        </div>

        <div className="col-span-12 md:col-span-3 lg:col-span-2">
          <DiamondRadarChart
            data={diamondRadarSimpleData}
            title="Radar"
            showMultipleSeries={false}
            className="h-[260px]"
          />
        </div>

        {/* Row 3: Pie | Donut (240) | Scatter | Donut (341) | Small Scatter */}
        <div className="col-span-6 md:col-span-3 lg:col-span-2">
          <PieDonutChart
            data={pieData}
            title="Pie"
            isDonut={true}
            centerValue={121}
            className="h-[260px]"
          />
        </div>

        <div className="col-span-6 md:col-span-3 lg:col-span-2">
          <PieDonutChart
            data={donutData}
            title="Pie"
            isDonut={true}
            centerValue={240}
            className="h-[260px]"
          />
        </div>

        <div className="col-span-12 md:col-span-3 lg:col-span-3">
          <ScatterBubbleChart
            data={scatterData}
            title="Scatter"
            className="h-[260px]"
          />
        </div>

        <div className="col-span-6 md:col-span-3 lg:col-span-3">
          <PieDonutChart
            data={donutData}
            title="Pie"
            isDonut={true}
            centerValue={341}
            className="h-[260px]"
          />
        </div>

        <div className="col-span-6 md:col-span-3 lg:col-span-2">
          <SmallScatterChart
            data={smallScatterData}
            title="Scatter"
            className="h-[260px]"
          />
        </div>

        {/* Row 4: Vertical Bar | Bar&Line (wide) */}
        <div className="col-span-12 md:col-span-4 lg:col-span-4">
          <VerticalBarChart
            data={verticalBarData}
            title="Bar"
            className="h-[280px]"
          />
        </div>

        <div className="col-span-12 md:col-span-8 lg:col-span-8">
          <BarLineChart
            data={barLineData}
            title="Bar&Line"
            className="h-[280px]"
          />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  );
}
