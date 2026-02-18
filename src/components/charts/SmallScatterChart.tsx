import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';
import { ChartCard } from '../ui/ChartCard';

interface DataItem {
  x: number;
  y: number;
  name: string;
}

interface SmallScatterChartProps {
  data: DataItem[];
  title?: string;
  className?: string;
}

export function SmallScatterChart({
  data,
  title = 'Scatter',
  className = '',
}: SmallScatterChartProps) {
  const { colors, chartColors } = useTheme();

  // Custom shape for scatter points with different colors
  const CustomizedShape = (props: any) => {
    const { cx, cy, payload } = props;
    const index = data.findIndex((d) => d.name === payload.name);
    const color = chartColors[index % chartColors.length];

    return (
      <circle
        cx={cx}
        cy={cy}
        r={4}
        fill={color}
        fillOpacity={0.8}
        stroke={color}
        strokeWidth={1}
      />
    );
  };

  return (
    <ChartCard title={title} className={className}>
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={colors.grid}
          />
          <XAxis
            type="number"
            dataKey="x"
            tick={{ fill: colors.textSecondary, fontSize: 9 }}
            axisLine={{ stroke: colors.grid }}
            tickLine={false}
            hide
          />
          <YAxis
            type="number"
            dataKey="y"
            tick={{ fill: colors.textSecondary, fontSize: 9 }}
            axisLine={{ stroke: colors.grid }}
            tickLine={false}
            hide
          />
          <Tooltip
            contentStyle={{
              backgroundColor: colors.card,
              border: `1px solid ${colors.cardBorder}`,
              borderRadius: 8,
              color: colors.text,
              fontSize: 11,
            }}
            formatter={(value: number, name: string) => [value, name]}
          />
          <Scatter
            name="Data"
            data={data}
            shape={<CustomizedShape />}
          />
        </ScatterChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
