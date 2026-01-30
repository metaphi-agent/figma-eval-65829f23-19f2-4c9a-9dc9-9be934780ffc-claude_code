import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { subject: 'Figma', 2022: 85, 2023: 70, 2024: 90 },
  { subject: 'Sketch', 2022: 60, 2023: 75, 2024: 65 },
  { subject: 'XD', 2022: 55, 2023: 50, 2024: 80 },
];

export default function RadarChartComponent() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={data}>
        <PolarGrid stroke="rgba(255, 255, 255, 0.15)" />
        <PolarAngleAxis
          dataKey="subject"
          tick={{ fill: '#B4B8C8', fontSize: 13 }}
          stroke="rgba(255, 255, 255, 0.2)"
        />
        <Radar
          name="2022"
          dataKey="2022"
          stroke="#6B7FEE"
          fill="#6B7FEE"
          fillOpacity={0.3}
        />
        <Radar
          name="2023"
          dataKey="2023"
          stroke="#4ECDC4"
          fill="#4ECDC4"
          fillOpacity={0.3}
        />
        <Radar
          name="2024"
          dataKey="2024"
          stroke="#F2A365"
          fill="#F2A365"
          fillOpacity={0.3}
        />
        <Legend
          iconType="circle"
          wrapperStyle={{ paddingTop: '10px', fontSize: '13px' }}
          formatter={(value) => <span style={{ color: '#B4B8C8' }}>{value}</span>}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
