import { useTheme } from '../../context/ThemeContext';

interface LegendItem {
  label: string;
  color: string;
}

interface LegendProps {
  items: LegendItem[];
  direction?: 'horizontal' | 'vertical';
}

export function Legend({ items, direction = 'horizontal' }: LegendProps) {
  const { colors } = useTheme();

  return (
    <div
      className={`flex gap-4 ${direction === 'vertical' ? 'flex-col' : 'flex-row flex-wrap justify-center'}`}
    >
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          <span
            className="text-xs"
            style={{ color: colors.textSecondary }}
          >
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
