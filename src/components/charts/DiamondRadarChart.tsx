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
  C?: number;
  value?: number;
  fullMark: number;
}

interface DiamondRadarChartProps {
  data: DataItem[];
  title?: string;
  showMultipleSeries?: boolean;
  className?: string;
}

export function DiamondRadarChart({
  data,
  title = 'Radar',
  showMultipleSeries = true,
  className = '',
}: DiamondRadarChartProps) {
  const { colors, chartColors } = useTheme();

  const legendItems = showMultipleSeries
    ? [
        { label: '2022', color: chartColors[0] },
        { label: '2023', color: chartColors[1] },
        { label: '2024', color: chartColors[2] },
      ]
    : [
        { label: 'Figma', color: chartColors[0] },
        { label: 'Sketch', color: chartColors[1] },
      ];

  return (
    <ChartCard title={title} className={className}>
      <ResponsiveContainer width="100%" height="85%">
        <RadarChart cx="50%" cy="50%" outerRadius="65%" data={data}>
          <PolarGrid stroke={colors.grid} gridType="polygon" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: colors.textSecondary, fontSize: 10 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: colors.textSecondary, fontSize: 9 }}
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
          {showMultipleSeries ? (
            <>
              <Radar
                name="2022"
                dataKey="A"
                stroke={chartColors[0]}
                fill={chartColors[0]}
                fillOpacity={0.25}
                strokeWidth={2}
              />
              <Radar
                name="2023"
                dataKey="B"
                stroke={chartColors[1]}
                fill={chartColors[1]}
                fillOpacity={0.25}
                strokeWidth={2}
              />
              <Radar
                name="2024"
                dataKey="C"
                stroke={chartColors[2]}
                fill={chartColors[2]}
                fillOpacity={0.25}
                strokeWidth={2}
              />
            </>
          ) : (
            <>
              <Radar
                name="Figma"
                dataKey="A"
                stroke={chartColors[0]}
                fill={chartColors[0]}
                fillOpacity={0.3}
                strokeWidth={2}
              />
              <Radar
                name="Sketch"
                dataKey="B"
                stroke={chartColors[1]}
                fill={chartColors[1]}
                fillOpacity={0.3}
                strokeWidth={2}
              />
            </>
          )}
        </RadarChart>
      </ResponsiveContainer>
      <Legend items={legendItems} />
    </ChartCard>
  );
}
