import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';
import { ChartCard } from '../ui/ChartCard';
import { Legend } from '../ui/Legend';

interface DataItem {
  name: string;
  series1: number;
  series2: number;
  series3: number;
}

interface StackedBarChartProps {
  data: DataItem[];
  title?: string;
  className?: string;
}

export function StackedBarChart({
  data,
  title = 'Bar',
  className = '',
}: StackedBarChartProps) {
  const { colors, chartColors } = useTheme();

  const legendItems = [
    { label: '2021', color: chartColors[0] },
    { label: '2022', color: chartColors[1] },
    { label: '2023', color: chartColors[2] },
  ];

  return (
    <ChartCard title={title} className={className}>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
          barCategoryGap="25%"
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={colors.grid}
            vertical={false}
          />
          <XAxis
            dataKey="name"
            tick={{ fill: colors.textSecondary, fontSize: 10 }}
            axisLine={{ stroke: colors.grid }}
            tickLine={false}
            angle={-45}
            textAnchor="end"
            height={60}
          />
          <YAxis
            tick={{ fill: colors.textSecondary, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: colors.card,
              border: `1px solid ${colors.cardBorder}`,
              borderRadius: 8,
              color: colors.text,
            }}
            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
          />
          <Bar dataKey="series1" stackId="a" fill={chartColors[0]} />
          <Bar dataKey="series2" stackId="a" fill={chartColors[1]} />
          <Bar dataKey="series3" stackId="a" fill={chartColors[2]} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <Legend items={legendItems} />
    </ChartCard>
  );
}
