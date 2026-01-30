import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Figma', 2021: 60, 2022: 45 },
  { name: 'Sketch', 2021: 15, 2022: 50 },
  { name: 'XD', 2021: 30, 2022: 35 },
  { name: 'Photoshop', 2021: 20, 2022: 70 },
  { name: 'Illustrator', 2021: 35, 2022: 25 },
  { name: 'AfterEffect', 2021: 10, 2022: 15 },
  { name: 'InDesign', 2021: 55, 2022: 50 },
  { name: 'Maya', 2021: 15, 2022: 40 },
  { name: 'Premiere', 2021: 50, 2022: 80 },
  { name: 'Final Cut', 2021: 45, 2022: 75 },
  { name: 'Figma', 2021: 75, 2022: 50 },
  { name: 'Sketch', 2021: 35, 2022: 15 },
];

export default function BarChartComponent() {
  return (
    <ResponsiveContainer width="100%" height={840}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="rgba(255, 255, 255, 0.1)"
          horizontal={true}
          vertical={true}
        />
        <XAxis
          type="number"
          stroke="#8B90A0"
          tick={{ fill: '#8B90A0', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          domain={[0, 100]}
        />
        <YAxis
          type="category"
          dataKey="name"
          stroke="#8B90A0"
          tick={{ fill: '#B4B8C8', fontSize: 13 }}
          axisLine={false}
          tickLine={false}
          width={80}
        />
        <Legend
          iconType="circle"
          wrapperStyle={{
            paddingTop: '20px',
            fontSize: '13px'
          }}
          formatter={(value) => <span style={{ color: '#B4B8C8' }}>{value}</span>}
        />
        <Bar
          dataKey="2021"
          fill="#6B7FEE"
          radius={[0, 4, 4, 0]}
          barSize={16}
        />
        <Bar
          dataKey="2022"
          fill="#4ECDC4"
          radius={[0, 4, 4, 0]}
          barSize={16}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
