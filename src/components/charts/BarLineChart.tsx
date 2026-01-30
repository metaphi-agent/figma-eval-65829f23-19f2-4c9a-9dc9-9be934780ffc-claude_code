import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';
import { ChartCard } from '../ui/ChartCard';
import { Legend } from '../ui/Legend';

interface DataItem {
  name: string;
  bar2021: number;
  bar2022: number;
  line2021: number;
}

interface BarLineChartProps {
  data: DataItem[];
  title?: string;
  className?: string;
}

export function BarLineChart({
  data,
  title = 'Bar&Line',
  className = '',
}: BarLineChartProps) {
  const { colors, chartColors } = useTheme();

  const legendItems = [
    { label: '2021', color: chartColors[0] },
    { label: '2022', color: chartColors[1] },
    { label: '2023', color: chartColors[2] },
    { label: '2024', color: chartColors[3] },
  ];

  return (
    <ChartCard title={title} className={className}>
      <ResponsiveContainer width="100%" height="85%">
        <ComposedChart
          data={data}
          margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
        >
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={chartColors[2]} stopOpacity={0.4} />
              <stop offset="100%" stopColor={chartColors[2]} stopOpacity={0.05} />
            </linearGradient>
          </defs>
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
          <Bar dataKey="bar2021" fill={chartColors[0]} barSize={20} radius={[2, 2, 0, 0]} />
          <Bar dataKey="bar2022" fill={chartColors[1]} barSize={20} radius={[2, 2, 0, 0]} />
          <Area
            type="monotone"
            dataKey="line2021"
            fill="url(#areaGradient)"
            stroke={chartColors[2]}
            strokeWidth={2}
          />
        </ComposedChart>
      </ResponsiveContainer>
      <Legend items={legendItems} />
    </ChartCard>
  );
}
