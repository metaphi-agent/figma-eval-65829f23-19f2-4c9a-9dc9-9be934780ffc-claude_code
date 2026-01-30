import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Jan', 2021: 40, 2022: 60 },
  { name: 'Feb', 2021: 50, 2022: 70 },
  { name: 'Mar', 2021: 45, 2022: 65 },
  { name: 'Apr', 2021: 60, 2022: 80 },
  { name: 'May', 2021: 70, 2022: 85 },
  { name: 'Jun', 2021: 65, 2022: 90 },
];

export default function AreaChartComponent() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
        <defs>
          <linearGradient id="color2021" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#6B7FEE" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#6B7FEE" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="color2022" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#4ECDC4" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#4ECDC4" stopOpacity={0}/>
          </linearGradient>
        </defs>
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
        <Area
          type="monotone"
          dataKey="2021"
          stroke="#6B7FEE"
          strokeWidth={2}
          fill="url(#color2021)"
        />
        <Area
          type="monotone"
          dataKey="2022"
          stroke="#4ECDC4"
          strokeWidth={2}
          fill="url(#color2022)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
