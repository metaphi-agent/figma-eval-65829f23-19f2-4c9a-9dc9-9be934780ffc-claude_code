import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';
import { ChartCard } from '../ui/ChartCard';
import { Legend } from '../ui/Legend';

interface DataItem {
  name: string;
  value2021: number;
  value2022: number;
}

interface HorizontalBarChartProps {
  data: DataItem[];
  title?: string;
  className?: string;
}

export function HorizontalBarChart({
  data,
  title = 'Bar',
  className = '',
}: HorizontalBarChartProps) {
  const { colors, chartColors } = useTheme();

  const legendItems = [
    { label: '2021', color: chartColors[0] },
    { label: '2022', color: chartColors[1] },
  ];

  return (
    <ChartCard title={title} className={className}>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart
          layout="vertical"
          data={data}
          margin={{ top: 10, right: 30, left: 40, bottom: 10 }}
          barCategoryGap="20%"
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={colors.grid}
            horizontal={true}
            vertical={false}
          />
          <XAxis
            type="number"
            tick={{ fill: colors.textSecondary, fontSize: 11 }}
            axisLine={{ stroke: colors.grid }}
            tickLine={false}
            domain={[0, 100]}
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: colors.textSecondary, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={70}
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
          <Bar dataKey="value2021" fill={chartColors[0]} radius={[0, 4, 4, 0]} barSize={8} />
          <Bar dataKey="value2022" fill={chartColors[1]} radius={[0, 4, 4, 0]} barSize={8} />
        </BarChart>
      </ResponsiveContainer>
      <Legend items={legendItems} />
    </ChartCard>
  );
}
