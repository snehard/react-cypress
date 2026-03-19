import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Mail, ShieldCheck, LayoutDashboard } from 'lucide-react';
import { motion } from 'motion/react';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2 text-indigo-600">
          <LayoutDashboard className="w-6 h-6" />
          <span className="font-bold text-xl tracking-tight">AuthDemo</span>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2 text-slate-600 hover:text-red-600 font-medium transition-colors px-4 py-2 rounded-lg hover:bg-red-50"
          id="logout-btn"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </nav>

      <main className="max-w-4xl mx-auto p-6 md:p-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden"
        >
          <div className="bg-indigo-600 h-32 relative">
            <div className="absolute -bottom-12 left-8 p-1 bg-white rounded-2xl shadow-lg">
              <div className="w-24 h-24 bg-slate-100 rounded-xl flex items-center justify-center text-indigo-600">
                <User className="w-12 h-12" />
              </div>
            </div>
          </div>

          <div className="pt-16 pb-12 px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h1 className="text-3xl font-bold text-slate-900" id="user-name">
                  {user?.name}
                </h1>
                <div className="flex items-center gap-2 text-slate-500 mt-2">
                  <Mail className="w-4 h-4" />
                  <span id="user-email">{user?.email}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full border border-emerald-100 font-medium self-start">
                <ShieldCheck className="w-5 h-5" />
                <span>Verified Account</span>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Account Status', value: 'Active', color: 'text-emerald-600' },
                { label: 'Last Login', value: 'Just now', color: 'text-slate-600' },
                { label: 'Security Level', value: 'High', color: 'text-indigo-600' },
              ].map((stat, i) => (
                <div key={i} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <p className="text-slate-500 text-sm font-medium mb-1">{stat.label}</p>
                  <p className={stat.color + " text-xl font-bold"}>{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 p-8 bg-indigo-50 rounded-3xl border border-indigo-100">
              <h2 className="text-xl font-bold text-indigo-900 mb-4">Welcome to your Dashboard</h2>
              <p className="text-indigo-700/80 leading-relaxed">
                This is a protected area only accessible to authenticated users. Your data is stored locally in your browser's localStorage for this demonstration.
              </p>
              <div className="mt-6 flex gap-4">
                <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                  Edit Profile
                </button>
                <button className="bg-white text-indigo-600 px-6 py-2.5 rounded-xl font-semibold border border-indigo-200 hover:bg-indigo-50 transition-all">
                  Settings
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
