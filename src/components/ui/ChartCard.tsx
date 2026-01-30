import { ReactNode } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function ChartCard({ title, subtitle, children, className = '' }: ChartCardProps) {
  const { colors, theme } = useTheme();

  return (
    <div
      className={`rounded-3xl p-4 flex flex-col ${className}`}
      style={{
        backgroundColor: colors.card,
        boxShadow: theme === 'dark'
          ? '0 40px 100px rgba(10, 20, 56, 0.4)'
          : '0 10px 40px rgba(0, 0, 0, 0.08)',
      }}
    >
      <div className="flex items-center justify-between mb-3 px-2">
        <div>
          <h3
            className="text-sm font-medium"
            style={{ color: colors.text }}
          >
            {title}
          </h3>
          {subtitle && (
            <p
              className="text-xs mt-0.5"
              style={{ color: colors.textSecondary }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
      <div className="flex-1 min-h-0">
        {children}
      </div>
    </div>
  );
}
