import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useTheme } from '../../context/ThemeContext';
import { ChartCard } from '../ui/ChartCard';
import { Legend } from '../ui/Legend';

interface DataItem {
  name: string;
  value: number;
}

interface PieDonutChartProps {
  data: DataItem[];
  title?: string;
  isDonut?: boolean;
  centerValue?: number;
  className?: string;
}

export function PieDonutChart({
  data,
  title = 'Pie',
  isDonut = false,
  centerValue,
  className = '',
}: PieDonutChartProps) {
  const { colors, chartColors } = useTheme();

  const total = data.reduce((acc, item) => acc + item.value, 0);
  const displayValue = centerValue ?? total;

  const legendItems = data.map((item, index) => ({
    label: item.name,
    color: chartColors[index % chartColors.length],
  }));

  return (
    <ChartCard title={title} className={className}>
      <div className="relative h-[85%]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip
              contentStyle={{
                backgroundColor: colors.card,
                border: `1px solid ${colors.cardBorder}`,
                borderRadius: 8,
                color: colors.text,
              }}
              formatter={(value: number) => [`${value}`, '']}
            />
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={isDonut ? '60%' : 0}
              outerRadius="80%"
              paddingAngle={isDonut ? 2 : 0}
              dataKey="value"
              stroke="none"
            >
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={chartColors[index % chartColors.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        {isDonut && (
          <div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center"
            style={{ marginTop: '-8px' }}
          >
            <div
              className="text-3xl font-bold"
              style={{ color: colors.text }}
            >
              {displayValue}
            </div>
          </div>
        )}
      </div>
      <Legend items={legendItems} />
    </ChartCard>
  );
}
