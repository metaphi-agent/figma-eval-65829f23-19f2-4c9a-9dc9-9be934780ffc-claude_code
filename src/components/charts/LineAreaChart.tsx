import {
  AreaChart,
  Area,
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
  value2020: number;
  value2021: number;
  value2022: number;
}

interface LineAreaChartProps {
  data: DataItem[];
  title?: string;
  className?: string;
}

export function LineAreaChart({
  data,
  title = 'Line',
  className = '',
}: LineAreaChartProps) {
  const { colors, chartColors } = useTheme();

  const legendItems = [
    { label: '2020', color: chartColors[0] },
    { label: '2021', color: chartColors[1] },
    { label: '2022', color: chartColors[2] },
  ];

  return (
    <ChartCard title={title} className={className}>
      <ResponsiveContainer width="100%" height="85%">
        <AreaChart
          data={data}
          margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
        >
          <defs>
            <linearGradient id="area1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={chartColors[0]} stopOpacity={0.4} />
              <stop offset="100%" stopColor={chartColors[0]} stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="area2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={chartColors[1]} stopOpacity={0.4} />
              <stop offset="100%" stopColor={chartColors[1]} stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="area3" x1="0" y1="0" x2="0" y2="1">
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
          />
          <Area
            type="monotone"
            dataKey="value2020"
            stroke={chartColors[0]}
            fill="url(#area1)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="value2021"
            stroke={chartColors[1]}
            fill="url(#area2)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="value2022"
            stroke={chartColors[2]}
            fill="url(#area3)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
      <Legend items={legendItems} />
    </ChartCard>
  );
}
