import { useEffect, useState } from 'react';
import axios from 'axios';
import HealthForm from '../components/HealthForm';
import HealthChart from '../components/HealthChart';
import Navbar from '../components/Navbar';
import '../App.css';

function Dashboard() {
  const [entries, setEntries] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const fetchEntries = async () => {
    const token = localStorage.getItem('token');
    const res = await axios.get('https://health-tracker-api-bw2t.onrender.com/api/health', {
      headers: { Authorization: `Bearer ${token}` }
    });
    setEntries(res.data);
  };

  useEffect(() => { fetchEntries(); }, []);

  const getWeeklyReport = () => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const weekEntries = entries.filter(e => new Date(e.date) >= oneWeekAgo);
    if (weekEntries.length === 0) return null;

    const avg = (key) => (
      weekEntries.reduce((sum, e) => sum + (parseFloat(e[key]) || 0), 0) / weekEntries.length
    ).toFixed(1);

    return {
      calories: avg('calories'),
      water: avg('water'),
      sleep: avg('sleep'),
      exercise: avg('exercise'),
      weight: avg('weight'),
      days: weekEntries.length
    };
  };

  const report = getWeeklyReport();

  return (
    <div className={darkMode ? 'dark' : ''}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <div className="dashboard">
        <h2>My Health Dashboard</h2>
        <HealthForm onSubmit={fetchEntries} />

        {report && (
          <div className="weekly-report">
            <h3>📊 Weekly Report (Last 7 Days — {report.days} entries)</h3>
            <div className="report-grid">
              <div className="report-card">🔥 Avg Calories<span>{report.calories} kcal</span></div>
              <div className="report-card">💧 Avg Water<span>{report.water} L</span></div>
              <div className="report-card">😴 Avg Sleep<span>{report.sleep} hrs</span></div>
              <div className="report-card">🏃 Avg Exercise<span>{report.exercise} mins</span></div>
              <div className="report-card">⚖️ Avg Weight<span>{report.weight} kg</span></div>
            </div>
          </div>
        )}

        <HealthChart data={entries} />
      </div>
    </div>
  );
}

export default Dashboard;