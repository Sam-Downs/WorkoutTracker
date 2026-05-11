import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { formatDate } from '../../utils/formatDate';

export function SessionDetail({ session, onClose }) {
  const [groups, setGroups] = useState(null);

  useEffect(() => {
    if (!session) return;
    supabase
      .from('workout_sets')
      .select('*, exercises(name)')
      .eq('session_id', session.id)
      .order('set_number')
      .then(({ data }) => {
        const map = {};
        for (const row of data || []) {
          const name = row.exercises.name;
          if (!map[name]) map[name] = [];
          map[name].push(row);
        }
        setGroups(map);
      });
  }, [session]);

  if (!session) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative mt-auto bg-slate-900 rounded-t-3xl max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-slate-700">
          <div>
            <p className="text-white font-semibold text-lg">{formatDate(session.date)}</p>
            <p className="text-slate-400 text-sm">{session.workout_type}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-slate-400">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-4 space-y-5">
          {groups === null ? (
            <div className="flex justify-center py-8">
              <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : Object.keys(groups).length === 0 ? (
            <p className="text-slate-400 text-center py-8">No sets recorded.</p>
          ) : (
            Object.entries(groups).map(([name, exSets]) => (
              <div key={name}>
                <p className="text-white font-semibold mb-2">{name}</p>
                <div className="space-y-1">
                  {exSets.map((s, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-slate-500">Set {s.set_number}</span>
                      <span className="text-slate-300">
                        {s.weight != null ? `${s.weight} lbs` : 'BW'} × {s.reps} reps
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
