import { LoginForm } from '../components/auth/LoginForm';

export function AuthPage() {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-white text-center mb-2">Workout Tracker</h1>
        <p className="text-slate-400 text-center mb-8">Log your PPL splits</p>
        <div className="bg-slate-800 rounded-2xl p-6">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
