import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import '../App.css';

function HealthChart({ data }) {
  const formatted = data.map(entry => ({
    ...entry,
    date: new Date(entry.date).toLocaleDateString()
  }));

  return (
    <div className="chart-box">
      <h3>Health Trends</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={formatted}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="calories" stroke="#2d6a4f" />
          <Line type="monotone" dataKey="water" stroke="#52b788" />
          <Line type="monotone" dataKey="sleep" stroke="#ff7300" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default HealthChart;