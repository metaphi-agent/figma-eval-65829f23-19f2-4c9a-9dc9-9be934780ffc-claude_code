import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Jan', sales: 50, growth: 60 },
  { name: 'Feb', sales: 65, growth: 70 },
  { name: 'Mar', sales: 55, growth: 65 },
  { name: 'Apr', sales: 70, growth: 80 },
  { name: 'May', sales: 80, growth: 85 },
  { name: 'Jun', sales: 75, growth: 90 },
  { name: 'Jul', sales: 85, growth: 88 },
  { name: 'Aug', sales: 90, growth: 95 },
];

export default function ComposedChartComponent() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <ComposedChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="rgba(255, 255, 255, 0.1)"
          vertical={false}
        />
        <XAxis
          dataKey="name"
          stroke="#8B90A0"
          tick={{ fill: '#8B90A0', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          stroke="#8B90A0"
          tick={{ fill: '#8B90A0', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <Legend
          iconType="circle"
          wrapperStyle={{ fontSize: '13px' }}
          formatter={(value) => <span style={{ color: '#B4B8C8' }}>{value}</span>}
        />
        <Bar
          dataKey="sales"
          fill="#6B7FEE"
          radius={[4, 4, 0, 0]}
          barSize={24}
        />
        <Line
          type="monotone"
          dataKey="growth"
          stroke="#4ECDC4"
          strokeWidth={3}
          dot={{ fill: '#4ECDC4', r: 4 }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
