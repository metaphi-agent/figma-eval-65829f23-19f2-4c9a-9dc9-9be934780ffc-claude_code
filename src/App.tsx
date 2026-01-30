import { ThemeProvider, useTheme } from './context/ThemeContext';
import {
  HorizontalBarChart,
  StackedBarChart,
  VerticalBarChart,
  BarLineChart,
  LineAreaChart,
  RadarChartComponent,
  PieDonutChart,
  ScatterBubbleChart,
} from './components/charts';
import {
  horizontalBarData,
  stackedBarData,
  verticalBarData,
  barLineData,
  lineAreaData,
  radarData,
  radarSimpleData,
  pieData,
  donutData,
  scatterData,
  bubbleData,
} from './data/chartData';
import { Moon, Sun } from 'lucide-react';

function Dashboard() {
  const { theme, toggleTheme, colors } = useTheme();

  return (
    <div
      className="min-h-screen p-6 transition-colors duration-300"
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
          className="p-2 rounded-lg transition-colors"
          style={{
            backgroundColor: colors.card,
            color: colors.text,
          }}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Row 1 */}
        <div className="col-span-12 lg:col-span-4 xl:col-span-3">
          <HorizontalBarChart
            data={horizontalBarData}
            title="Bar"
            className="h-[500px]"
          />
        </div>

        <div className="col-span-12 lg:col-span-4 xl:col-span-5">
          <StackedBarChart
            data={stackedBarData}
            title="Bar"
            className="h-[340px]"
          />
        </div>

        <div className="col-span-12 lg:col-span-4 xl:col-span-4">
          <BarLineChart
            data={barLineData}
            title="Bar&Line"
            className="h-[340px]"
          />
        </div>

        {/* Row 2 - Radar and Line */}
        <div className="col-span-12 lg:col-span-6 xl:col-span-4">
          <RadarChartComponent
            data={radarData}
            title="Radar"
            className="h-[340px]"
          />
        </div>

        <div className="col-span-12 lg:col-span-6 xl:col-span-5">
          <LineAreaChart
            data={lineAreaData}
            title="Line"
            className="h-[340px]"
          />
        </div>

        <div className="col-span-12 lg:col-span-4 xl:col-span-3">
          <RadarChartComponent
            data={radarSimpleData}
            title="Radar"
            showSecondSeries={false}
            className="h-[340px]"
          />
        </div>

        {/* Row 3 - Pie, Scatter, Donut */}
        <div className="col-span-12 sm:col-span-6 lg:col-span-3">
          <PieDonutChart
            data={pieData}
            title="Pie"
            isDonut={false}
            className="h-[340px]"
          />
        </div>

        <div className="col-span-12 sm:col-span-6 lg:col-span-3">
          <PieDonutChart
            data={donutData}
            title="Pie"
            isDonut={true}
            centerValue={240}
            className="h-[340px]"
          />
        </div>

        <div className="col-span-12 lg:col-span-3">
          <ScatterBubbleChart
            data={scatterData}
            title="Scatter"
            className="h-[340px]"
          />
        </div>

        <div className="col-span-12 lg:col-span-3">
          <PieDonutChart
            data={donutData}
            title="Pie"
            isDonut={true}
            centerValue={341}
            className="h-[340px]"
          />
        </div>

        {/* Row 4 - Vertical Bars and Combined */}
        <div className="col-span-12 lg:col-span-4">
          <VerticalBarChart
            data={verticalBarData}
            title="Bar"
            className="h-[340px]"
          />
        </div>

        <div className="col-span-12 lg:col-span-8">
          <BarLineChart
            data={barLineData}
            title="Bar&Line"
            className="h-[340px]"
          />
        </div>

        {/* Row 5 - Additional scatter */}
        <div className="col-span-12 lg:col-span-6">
          <ScatterBubbleChart
            data={bubbleData}
            title="Scatter"
            isBubble={true}
            className="h-[340px]"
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
