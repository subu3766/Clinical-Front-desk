import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-300 via-indigo-300 to-purple-300 p-6">
      <div className="max-w-5xl w-full p-10 bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-10 border border-white/50">
        {/* Left Side */}
        <div className="flex flex-col justify-center">
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-700 to-indigo-700 drop-shadow-sm">
            Front Desk System
          </h1>
          <p className="mt-5 text-lg text-slate-700 leading-relaxed">
            Manage <span className="font-semibold text-indigo-600">queues</span>,{' '}
            <span className="font-semibold text-sky-600">appointments</span>, and{' '}
            <span className="font-semibold text-purple-600">doctor profiles</span>
            with an elegant and user-friendly interface designed for clinic staff.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/dashboard"
              className="px-8 py-3 bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-semibold rounded-xl shadow-md hover:from-sky-600 hover:to-indigo-600 transform hover:scale-[1.02] transition-all"
            >
              Open Dashboard
            </Link>
            <Link
              href="/login"
              className="px-8 py-3 border border-sky-300 text-sky-700 font-semibold rounded-xl shadow-sm bg-white/60 hover:bg-sky-50 transform hover:scale-[1.02] transition-all"
            >
              Staff Login
            </Link>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center justify-center">
          <img
            src="/clinic-ui.png"
            alt="Clinic UI Preview"
            className="w-full rounded-2xl shadow-lg border border-white/40 hover:scale-[1.02] transition-transform"
          />
        </div>
      </div>
    </div>
  );
}
