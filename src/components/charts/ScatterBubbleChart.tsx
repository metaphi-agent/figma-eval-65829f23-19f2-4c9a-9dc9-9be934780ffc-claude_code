import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ZAxis,
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';
import { ChartCard } from '../ui/ChartCard';
import { Legend } from '../ui/Legend';

interface DataItem {
  x: number;
  y: number;
  z: number;
  name: string;
}

interface ScatterBubbleChartProps {
  data: DataItem[];
  title?: string;
  isBubble?: boolean;
  className?: string;
}

export function ScatterBubbleChart({
  data,
  title = 'Scatter',
  isBubble = false,
  className = '',
}: ScatterBubbleChartProps) {
  const { colors, chartColors } = useTheme();

  const legendItems = [
    { label: 'InDesign', color: chartColors[0] },
    { label: 'Illustrator', color: chartColors[1] },
    { label: 'Photoshop', color: chartColors[2] },
    { label: 'XD', color: chartColors[3] },
  ];

  // Custom shape for scatter points
  const CustomizedShape = (props: any) => {
    const { cx, cy, payload } = props;
    const index = data.findIndex((d) => d.name === payload.name);
    const color = chartColors[index % chartColors.length];
    const size = isBubble ? Math.sqrt(payload.z) / 3 : 6;

    return (
      <circle
        cx={cx}
        cy={cy}
        r={size}
        fill={color}
        fillOpacity={0.7}
        stroke={color}
        strokeWidth={1}
      />
    );
  };

  return (
    <ChartCard title={title} className={className}>
      <ResponsiveContainer width="100%" height="85%">
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={colors.grid}
          />
          <XAxis
            type="number"
            dataKey="x"
            name="X"
            tick={{ fill: colors.textSecondary, fontSize: 11 }}
            axisLine={{ stroke: colors.grid }}
            tickLine={false}
          />
          <YAxis
            type="number"
            dataKey="y"
            name="Y"
            tick={{ fill: colors.textSecondary, fontSize: 11 }}
            axisLine={{ stroke: colors.grid }}
            tickLine={false}
          />
          {isBubble && <ZAxis type="number" dataKey="z" range={[60, 400]} />}
          <Tooltip
            contentStyle={{
              backgroundColor: colors.card,
              border: `1px solid ${colors.cardBorder}`,
              borderRadius: 8,
              color: colors.text,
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
      <Legend items={legendItems.slice(0, 4)} />
    </ChartCard>
  );
}
