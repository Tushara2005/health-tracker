import { useState } from 'react';
import axios from 'axios';
import '../App.css';

function HealthForm({ onSubmit }) {
  const [form, setForm] = useState({
    calories: '', water: '', sleep: '', exercise: '', weight: ''
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    await axios.post('https://health-tracker-api-bw2t.onrender.com/api/health', form, {
      headers: { Authorization: `Bearer ${token}` }
    });
    onSubmit();
  };

  return (
    <div className="health-form">
      <h3>Log Today's Health</h3>
      <form onSubmit={handleSubmit}>
        <div className="inputs">
          <input name="calories" placeholder="Calories (kcal)" value={form.calories} onChange={handleChange} type="number" />
          <input name="water" placeholder="Water (litres)" value={form.water} onChange={handleChange} type="number" />
          <input name="sleep" placeholder="Sleep (hours)" value={form.sleep} onChange={handleChange} type="number" />
          <input name="exercise" placeholder="Exercise (mins)" value={form.exercise} onChange={handleChange} type="number" />
          <input name="weight" placeholder="Weight (kg)" value={form.weight} onChange={handleChange} type="number" />
        </div>
        <button type="submit">Log Entry</button>
      </form>
    </div>
  );
}

export default HealthForm;