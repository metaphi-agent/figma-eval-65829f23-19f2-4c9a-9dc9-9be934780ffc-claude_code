import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from 'recharts';

const figmaData = [
  { x: 15, y: 65, z: 20 },
  { x: 25, y: 75, z: 30 },
  { x: 45, y: 95, z: 40 },
  { x: 55, y: 60, z: 35 },
  { x: 95, y: 85, z: 50 },
];

const sketchData = [
  { x: 30, y: 35, z: 35 },
  { x: 40, y: 20, z: 25 },
  { x: 60, y: 75, z: 30 },
  { x: 75, y: 65, z: 20 },
  { x: 100, y: 45, z: 25 },
];

const xdData = [
  { x: 50, y: 50, z: 45 },
  { x: 65, y: 90, z: 25 },
  { x: 90, y: 5, z: 15 },
  { x: 100, y: 40, z: 30 },
  { x: 105, y: 25, z: 35 },
];

export default function ScatterChartComponent() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="rgba(255, 255, 255, 0.1)"
        />
        <XAxis
          type="number"
          dataKey="x"
          stroke="#8B90A0"
          tick={{ fill: '#8B90A0', fontSize: 12 }}
          domain={[0, 100]}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          type="number"
          dataKey="y"
          stroke="#8B90A0"
          tick={{ fill: '#8B90A0', fontSize: 12 }}
          domain={[0, 100]}
          axisLine={false}
          tickLine={false}
        />
        <Legend
          iconType="circle"
          wrapperStyle={{ fontSize: '13px' }}
          formatter={(value) => <span style={{ color: '#B4B8C8' }}>{value}</span>}
        />
        <Scatter
          name="Figma"
          data={figmaData}
          fill="#6B7FEE"
          fillOpacity={0.6}
        />
        <Scatter
          name="Sketch"
          data={sketchData}
          fill="#4ECDC4"
          fillOpacity={0.6}
        />
        <Scatter
          name="XD"
          data={xdData}
          fill="#F2A365"
          fillOpacity={0.6}
        />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
