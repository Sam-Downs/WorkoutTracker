import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';
import { useExercises } from '../hooks/useExercises';
import { WorkoutTypeSelector } from '../components/log/WorkoutTypeSelector';
import { ExercisePicker } from '../components/log/ExercisePicker';
import { SetLogger } from '../components/log/SetLogger';
import { PageShell } from '../components/layout/PageShell';
import { todayISO } from '../utils/formatDate';

export function LogWorkoutPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { exercises, loading: exLoading } = useExercises();

  const [step, setStep] = useState('select-type');
  const [workoutType, setWorkoutType] = useState(null);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [sets, setSets] = useState({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const filteredExercises = exercises.filter(e => e.workout_type === workoutType);
  const selectedExercises = filteredExercises.filter(e => selectedIds.has(e.id));

  function toggleExercise(id) {
    setSelectedIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function handleTypeSelect(type) {
    setWorkoutType(type);
    setSelectedIds(new Set());
    setSets({});
    setStep('select-exercises');
  }

  function totalSets() {
    return Object.values(sets).reduce((acc, arr) => acc + arr.filter(s => s.reps).length, 0);
  }

  async function saveWorkout() {
    setSaving(true);
    setError('');
    try {
      const { data: session, error: sessionErr } = await supabase
        .from('workout_sessions')
        .insert({ user_id: user.id, date: todayISO(), workout_type: workoutType })
        .select()
        .single();

      if (sessionErr) throw sessionErr;

      const flatSets = [];
      for (const ex of selectedExercises) {
        const exSets = sets[ex.id] || [];
        exSets.forEach((s, i) => {
          if (!s.reps) return;
          flatSets.push({
            session_id: session.id,
            exercise_id: ex.id,
            set_number: i + 1,
            weight: s.weight ? parseFloat(s.weight) : null,
            reps: parseInt(s.reps, 10),
          });
        });
      }

      if (flatSets.length > 0) {
        const { error: setsErr } = await supabase.from('workout_sets').insert(flatSets);
        if (setsErr) throw setsErr;
      }

      navigate('/history');
    } catch (err) {
      setError(err.message || 'Failed to save. Please try again.');
      setSaving(false);
    }
  }

  const stepTitles = {
    'select-type': 'Log Workout',
    'select-exercises': workoutType || 'Log Workout',
    'log-sets': workoutType || 'Log Workout',
  };

  return (
    <PageShell title={stepTitles[step]}>
      {step === 'select-type' && (
        <WorkoutTypeSelector onSelect={handleTypeSelect} />
      )}

      {step === 'select-exercises' && (
        <>
          <button
            onClick={() => setStep('select-type')}
            className="flex items-center gap-1 text-slate-400 text-sm mb-4 -ml-1"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          {exLoading ? (
            <div className="flex justify-center py-12">
              <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <ExercisePicker
              exercises={filteredExercises}
              selectedIds={selectedIds}
              onToggle={toggleExercise}
              onContinue={() => setStep('log-sets')}
            />
          )}
        </>
      )}

      {step === 'log-sets' && (
        <>
          <button
            onClick={() => setStep('select-exercises')}
            className="flex items-center gap-1 text-slate-400 text-sm mb-4 -ml-1"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <SetLogger
            exercises={selectedExercises}
            sets={sets}
            onSetsChange={setSets}
          />
          {error && <p className="text-red-400 text-sm mt-4">{error}</p>}
          <div className="mt-6">
            <button
              onClick={saveWorkout}
              disabled={saving || totalSets() === 0}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold py-4 rounded-2xl transition-colors"
            >
              {saving ? 'Saving…' : `Save Workout (${totalSets()} set${totalSets() !== 1 ? 's' : ''})`}
            </button>
          </div>
        </>
      )}
    </PageShell>
  );
}
