import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';
import { ChartCard } from '../ui/ChartCard';
import { Legend } from '../ui/Legend';

interface DataItem {
  subject: string;
  A?: number;
  B?: number;
  value?: number;
  fullMark: number;
}

interface RadarChartComponentProps {
  data: DataItem[];
  title?: string;
  showSecondSeries?: boolean;
  className?: string;
}

export function RadarChartComponent({
  data,
  title = 'Radar',
  showSecondSeries = true,
  className = '',
}: RadarChartComponentProps) {
  const { colors, chartColors } = useTheme();

  const legendItems = showSecondSeries
    ? [
        { label: '2022', color: chartColors[0] },
        { label: '2023', color: chartColors[1] },
      ]
    : [{ label: 'Value', color: chartColors[0] }];

  return (
    <ChartCard title={title} className={className}>
      <ResponsiveContainer width="100%" height="85%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke={colors.grid} />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: colors.textSecondary, fontSize: 10 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 150]}
            tick={{ fill: colors.textSecondary, fontSize: 10 }}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: colors.card,
              border: `1px solid ${colors.cardBorder}`,
              borderRadius: 8,
              color: colors.text,
            }}
          />
          {showSecondSeries ? (
            <>
              <Radar
                name="2022"
                dataKey="A"
                stroke={chartColors[0]}
                fill={chartColors[0]}
                fillOpacity={0.3}
                strokeWidth={2}
              />
              <Radar
                name="2023"
                dataKey="B"
                stroke={chartColors[1]}
                fill={chartColors[1]}
                fillOpacity={0.3}
                strokeWidth={2}
              />
            </>
          ) : (
            <Radar
              name="Value"
              dataKey="value"
              stroke={chartColors[0]}
              fill={chartColors[0]}
              fillOpacity={0.4}
              strokeWidth={2}
            />
          )}
        </RadarChart>
      </ResponsiveContainer>
      <Legend items={legendItems} />
    </ChartCard>
  );
}
