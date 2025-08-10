import { useEffect, useState } from 'react';
import axios from 'axios';

function Card({ title, children, color }) {
  return (
    <div
      className={`p-5 rounded-2xl shadow-lg bg-white/80 backdrop-blur-sm border border-white/40 hover:shadow-xl transition-all transform hover:scale-[1.01]`}
    >
      <h2
        className={`text-xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r ${color}`}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}

export default function Dashboard() {
  const [queue, setQueue] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [q, d, a] = await Promise.all([
        axios.get('/api/queue'),
        axios.get('/api/doctors'),
        axios.get('/api/appointments'),
      ]);
      setQueue(q.data);
      setDoctors(d.data);
      setAppointments(a.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addWalkin = async () => {
    const name = prompt('Patient name');
    if (!name) return;
    await axios.post('/api/queue/add', { patientName: name });
    fetchAll();
  };

  const statusColors = {
    waiting: 'bg-yellow-100 text-yellow-700',
    'with-doctor': 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700',
    skipped: 'bg-red-100 text-red-700',
  };

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-sky-100 via-indigo-100 to-purple-100">
      {/* Header */}
      <header className="flex items-center justify-between mb-10">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-indigo-600 drop-shadow-sm">
          Front Desk Dashboard
        </h1>
        <button
          onClick={addWalkin}
          className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-emerald-400 to-green-500 text-white font-semibold shadow-md hover:from-emerald-500 hover:to-green-600 transition-all"
        >
          + Add Walk-in
        </button>
      </header>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Queue */}
        <Card title="Queue" color="from-amber-500 to-orange-500">
          <ul>
            {queue.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between py-3 border-b border-slate-200"
              >
                <div>
                  <span className="font-bold text-slate-800">
                    #{item.queueNumber}
                  </span>{' '}
                  {item.patientName}
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[item.status]}`}
                  >
                    {item.status}
                  </span>
                  <select
                    className="border rounded p-1 text-sm"
                    defaultValue={item.status}
                    onChange={async (e) => {
                      await axios.put(`/api/queue/${item.id}/status`, {
                        status: e.target.value,
                      });
                      fetchAll();
                    }}
                  >
                    <option value="waiting">Waiting</option>
                    <option value="with-doctor">With Doctor</option>
                    <option value="completed">Completed</option>
                    <option value="skipped">Skipped</option>
                  </select>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        {/* Doctors */}
        <Card title="Doctors" color="from-sky-500 to-indigo-500">
          <ul>
            {doctors.map((d) => (
              <li
                key={d.id}
                className="py-3 border-b border-slate-200 flex items-center justify-between"
              >
                <div>
                  <div className="font-semibold text-slate-800">{d.name}</div>
                  <div className="text-sm text-slate-500">
                    {d.specialization} • {d.availability}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        {/* Appointments */}
        <Card title="Appointments" color="from-purple-500 to-pink-500">
          <ul>
            {appointments.map((a) => (
              <li
                key={a.id}
                className="py-3 border-b border-slate-200 flex justify-between items-center"
              >
                <div>
                  <div className="font-semibold text-slate-800">
                    {a.patientName}
                  </div>
                  <div className="text-sm text-slate-500">
                    {a.timeSlot} •{' '}
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[a.status]}`}
                    >
                      {a.status}
                    </span>
                  </div>
                </div>
                <button
                  onClick={async () => {
                    await axios.delete(`/api/appointments/${a.id}`);
                    fetchAll();
                  }}
                  className="px-3 py-1 text-sm rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
                >
                  Cancel
                </button>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
