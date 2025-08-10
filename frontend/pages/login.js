import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const r = await axios.post('/api/auth/login', { username, password });
      localStorage.setItem('token', r.data.token);
      router.push('/dashboard');
    } catch (err) {
      alert('Login failed (use backend /auth/register first)');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-400 via-indigo-400 to-purple-500">
      <form
        onSubmit={submit}
        className="w-full max-w-md bg-white/80 backdrop-blur-md p-10 rounded-2xl shadow-2xl border border-white/40 transition-transform transform hover:scale-[1.02]"
      >
        <h2 className="text-3xl font-extrabold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-indigo-600">
          Staff Login
        </h2>

        <label className="block mb-2 font-medium text-slate-700">Username</label>
        <input
          className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 mb-4 transition-all"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter your username"
        />

        <label className="block mb-2 font-medium text-slate-700">Password</label>
        <input
          type="password"
          className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 mb-6 transition-all"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
        />

        <button
          type="submit"
          className="w-full py-3 rounded-lg text-white font-semibold shadow-lg bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-600 hover:to-indigo-600 transition-all duration-300"
        >
          Login
        </button>

        <p className="mt-6 text-center text-sm text-slate-600">
          Forgot your password?{' '}
          <a
            href="#"
            className="text-indigo-500 hover:text-indigo-600 font-medium transition"
          >
            Reset here
          </a>
        </p>
      </form>
    </div>
  );
}
