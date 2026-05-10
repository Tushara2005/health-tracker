import { useEffect, useState } from 'react';
import axios from 'axios';
import HealthForm from '../components/HealthForm';
import HealthChart from '../components/HealthChart';
import Navbar from '../components/Navbar';
import '../App.css';

function Dashboard() {
  const [entries, setEntries] = useState([]);

  const fetchEntries = async () => {
    const token = localStorage.getItem('token');
    const res = await axios.get('https://health-tracker-api-bw2t.onrender.com/api/health', {
      headers: { Authorization: `Bearer ${token}` }
    });
    setEntries(res.data);
  };

  useEffect(() => { fetchEntries(); }, []);

  return (
    <div>
      <Navbar />
      <div className="dashboard">
        <h2>My Health Dashboard</h2>
        <HealthForm onSubmit={fetchEntries} />
        <HealthChart data={entries} />
      </div>
    </div>
  );
}

export default Dashboard;