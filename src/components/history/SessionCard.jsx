import { formatDate } from '../../utils/formatDate';

const typeBadge = {
  Push: 'bg-rose-500/20 text-rose-300',
  Pull: 'bg-blue-500/20 text-blue-300',
  Legs: 'bg-emerald-500/20 text-emerald-300',
};

export function SessionCard({ session, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-slate-800 rounded-2xl p-4 text-left active:scale-95 transition-transform"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white font-semibold">{formatDate(session.date)}</p>
          <p className="text-slate-400 text-sm mt-0.5">{session.set_count} set{session.set_count !== 1 ? 's' : ''} logged</p>
        </div>
        <span className={`text-sm font-semibold px-3 py-1 rounded-full ${typeBadge[session.workout_type] || 'bg-slate-700 text-slate-300'}`}>
          {session.workout_type}
        </span>
      </div>
    </button>
  );
}
