import { useState } from 'react';
import { LoginForm } from '../components/auth/LoginForm';
import { RegisterForm } from '../components/auth/RegisterForm';

export function AuthPage() {
  const [tab, setTab] = useState('login');

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-white text-center mb-2">Workout Tracker</h1>
        <p className="text-slate-400 text-center mb-8">Log your PPL splits</p>

        <div className="flex bg-slate-800 rounded-xl p-1 mb-6">
          <button
            onClick={() => setTab('login')}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${
              tab === 'login' ? 'bg-indigo-600 text-white' : 'text-slate-400'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setTab('register')}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${
              tab === 'register' ? 'bg-indigo-600 text-white' : 'text-slate-400'
            }`}
          >
            Register
          </button>
        </div>

        <div className="bg-slate-800 rounded-2xl p-6">
          {tab === 'login' ? <LoginForm /> : <RegisterForm />}
        </div>
      </div>
    </div>
  );
}
