import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Figma', value: 120 },
  { name: 'Sketch', value: 40 },
  { name: 'XD', value: 50 },
  { name: 'Photoshop', value: 30 },
];

const COLORS = ['#6B7FEE', '#8B90A0', '#F2A365', '#3DD9E8'];

export default function DonutChartComponent() {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="40%"
          cy="50%"
          innerRadius={80}
          outerRadius={120}
          paddingAngle={2}
          dataKey="value"
        >
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Legend
          layout="vertical"
          align="right"
          verticalAlign="middle"
          iconType="circle"
          formatter={(value) => <span style={{ color: '#B4B8C8', fontSize: '13px' }}>{value}</span>}
        />
        <text
          x="40%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          style={{
            fontSize: '32px',
            fontWeight: '600',
            fill: '#FFFFFF'
          }}
        >
          {total}
        </text>
      </PieChart>
    </ResponsiveContainer>
  );
}
