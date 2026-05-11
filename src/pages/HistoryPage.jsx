import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { SessionCard } from '../components/history/SessionCard';
import { SessionDetail } from '../components/history/SessionDetail';
import { PageShell } from '../components/layout/PageShell';

export function HistoryPage() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    supabase
      .from('workout_sessions')
      .select(`
        id, date, workout_type,
        workout_sets(count)
      `)
      .order('date', { ascending: false })
      .limit(30)
      .then(({ data }) => {
        const mapped = (data || []).map(s => ({
          ...s,
          set_count: s.workout_sets?.[0]?.count ?? 0,
        }));
        setSessions(mapped);
        setLoading(false);
      });
  }, []);

  return (
    <PageShell title="History">
      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : sessions.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-slate-400 text-lg">No workouts yet.</p>
          <p className="text-slate-500 text-sm mt-1">Log your first session to see it here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sessions.map(s => (
            <SessionCard key={s.id} session={s} onClick={() => setSelected(s)} />
          ))}
        </div>
      )}
      <SessionDetail session={selected} onClose={() => setSelected(null)} />
    </PageShell>
  );
}
