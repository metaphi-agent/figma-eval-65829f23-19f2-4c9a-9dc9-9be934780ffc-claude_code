import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Jan', 2021: 30, 2022: 50 },
  { name: 'Feb', 2021: 45, 2022: 60 },
  { name: 'Mar', 2021: 35, 2022: 55 },
  { name: 'Apr', 2021: 50, 2022: 70 },
  { name: 'May', 2021: 60, 2022: 75 },
  { name: 'Jun', 2021: 55, 2022: 80 },
];

export default function LineChartComponent() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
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
        <Line
          type="monotone"
          dataKey="2021"
          stroke="#6B7FEE"
          strokeWidth={3}
          dot={{ fill: '#6B7FEE', r: 4 }}
        />
        <Line
          type="monotone"
          dataKey="2022"
          stroke="#4ECDC4"
          strokeWidth={3}
          dot={{ fill: '#4ECDC4', r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
