import ChartCard from './components/ChartCard';
import BarChartComponent from './components/BarChartComponent';
import DonutChartComponent from './components/DonutChartComponent';
import RadarChartComponent from './components/RadarChartComponent';
import ScatterChartComponent from './components/ScatterChartComponent';
import LineChartComponent from './components/LineChartComponent';
import AreaChartComponent from './components/AreaChartComponent';
import ComposedChartComponent from './components/ComposedChartComponent';

export default function App() {
  return (
    <div className="min-h-screen bg-[#191C27] p-8">
      <div className="max-w-[1440px] mx-auto">
        <h1 className="text-white text-3xl font-bold mb-8">Charts Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* Tall Bar Chart */}
          <div className="xl:row-span-2">
            <ChartCard title="Bar">
              <BarChartComponent />
            </ChartCard>
          </div>

          {/* Line Chart */}
          <ChartCard title="Line">
            <LineChartComponent />
          </ChartCard>

          {/* Area Chart */}
          <ChartCard title="Area">
            <AreaChartComponent />
          </ChartCard>

          {/* Donut Chart 1 */}
          <ChartCard title="Pie">
            <DonutChartComponent />
          </ChartCard>

          {/* Radar Chart 1 */}
          <ChartCard title="Radar">
            <RadarChartComponent />
          </ChartCard>

          {/* Scatter Chart 1 */}
          <ChartCard title="Scatter">
            <ScatterChartComponent />
          </ChartCard>

          {/* Combined Bar & Line Chart - spans 2 columns */}
          <div className="md:col-span-2">
            <ChartCard title="Bar & Line">
              <ComposedChartComponent />
            </ChartCard>
          </div>

          {/* Donut Chart 2 */}
          <ChartCard title="Pie">
            <DonutChartComponent />
          </ChartCard>

          {/* Radar Chart 2 */}
          <ChartCard title="Radar">
            <RadarChartComponent />
          </ChartCard>

          {/* Scatter Chart 2 */}
          <ChartCard title="Scatter">
            <ScatterChartComponent />
          </ChartCard>
        </div>
      </div>
    </div>
  )
}
