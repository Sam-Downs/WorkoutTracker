import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useExercises } from '../hooks/useExercises';
import { ExerciseSelect } from '../components/progress/ExerciseSelect';
import { WeightChart } from '../components/progress/WeightChart';
import { RepsChart } from '../components/progress/RepsChart';
import { PageShell } from '../components/layout/PageShell';

function aggregateData(rows) {
  const byDate = {};
  for (const row of rows) {
    const date = row.workout_sessions.date;
    if (!byDate[date]) byDate[date] = { maxWeight: null, totalReps: 0 };
    if (row.weight != null) {
      byDate[date].maxWeight = byDate[date].maxWeight === null
        ? row.weight
        : Math.max(byDate[date].maxWeight, row.weight);
    }
    byDate[date].totalReps += row.reps;
  }

  const sorted = Object.entries(byDate).sort(([a], [b]) => a.localeCompare(b));
  return {
    weightData: sorted
      .filter(([, v]) => v.maxWeight !== null)
      .map(([date, v]) => ({ date, value: v.maxWeight })),
    repsData: sorted.map(([date, v]) => ({ date, value: v.totalReps })),
  };
}

export function ProgressPage() {
  const { exercises, loading: exLoading } = useExercises();
  const [selectedId, setSelectedId] = useState(null);
  const [weightData, setWeightData] = useState([]);
  const [repsData, setRepsData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selectedId) return;
    setLoading(true);
    supabase
      .from('workout_sets')
      .select('weight, reps, workout_sessions!inner(date)')
      .eq('exercise_id', selectedId)
      .order('workout_sessions(date)', { ascending: true })
      .then(({ data }) => {
        const { weightData, repsData } = aggregateData(data || []);
        setWeightData(weightData);
        setRepsData(repsData);
        setLoading(false);
      });
  }, [selectedId]);

  return (
    <PageShell title="Progress">
      {exLoading ? (
        <div className="flex justify-center py-16">
          <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          <ExerciseSelect exercises={exercises} value={selectedId} onChange={setSelectedId} />

          {selectedId && (
            <div className="mt-6 space-y-6">
              {loading ? (
                <div className="flex justify-center py-12">
                  <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                </div>
              ) : (
                <>
                  <div className="bg-slate-800 rounded-2xl p-4">
                    <p className="text-slate-400 text-sm font-medium mb-3">Max Weight (lbs)</p>
                    <WeightChart data={weightData} />
                  </div>
                  <div className="bg-slate-800 rounded-2xl p-4">
                    <p className="text-slate-400 text-sm font-medium mb-3">Total Reps per Session</p>
                    <RepsChart data={repsData} />
                  </div>
                </>
              )}
            </div>
          )}

          {!selectedId && (
            <div className="text-center py-16">
              <p className="text-slate-400">Select an exercise above to view your progress charts.</p>
            </div>
          )}
        </>
      )}
    </PageShell>
  );
}
