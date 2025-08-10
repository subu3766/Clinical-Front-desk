import '../styles/globals.css';
import { useEffect } from 'react';
import axios from 'axios';
axios.defaults.baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';


export default function App({ Component, pageProps }) {
  // Optional: Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-purple-50 text-slate-800">
      {/* Top Navigation */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-indigo-600">
            Clinic Front Desk
          </h1>
          <nav className="flex gap-6 text-slate-600 font-medium">
            <a href="/" className="hover:text-sky-600 transition">Home</a>
            <a href="/dashboard" className="hover:text-sky-600 transition">Dashboard</a>
            <a href="/login" className="hover:text-sky-600 transition">Login</a>
          </nav>
        </div>
      </header>

      {/* Page Content with fade-in */}
      <main className="animate-fadeIn">
        <Component {...pageProps} />
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-md border-t border-slate-200 mt-10 py-4 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Clinic Front Desk System. All rights reserved.
      </footer>
    </div>
  );
}
