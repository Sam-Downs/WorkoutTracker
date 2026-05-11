import { SetRow } from './SetRow';

export function SetLogger({ exercises, sets, onSetsChange }) {
  function addSet(exerciseId) {
    const current = sets[exerciseId] || [];
    onSetsChange({
      ...sets,
      [exerciseId]: [...current, { weight: '', reps: '' }],
    });
  }

  function updateSet(exerciseId, idx, value) {
    const updated = sets[exerciseId].map((s, i) => (i === idx ? value : s));
    onSetsChange({ ...sets, [exerciseId]: updated });
  }

  function removeSet(exerciseId, idx) {
    const updated = sets[exerciseId].filter((_, i) => i !== idx);
    onSetsChange({ ...sets, [exerciseId]: updated });
  }

  return (
    <div className="space-y-4">
      {exercises.map(ex => {
        const exSets = sets[ex.id] || [];
        return (
          <div key={ex.id} className="bg-slate-800 rounded-2xl p-4">
            <h3 className="text-white font-semibold mb-3">{ex.name}</h3>
            {exSets.length > 0 && (
              <div className="mb-2">
                <div className="flex gap-2 mb-1 pl-8">
                  <span className="flex-1 text-center text-xs text-slate-500">Weight</span>
                  <span className="flex-1 text-center text-xs text-slate-500">Reps</span>
                  <span className="w-8" />
                </div>
                {exSets.map((s, i) => (
                  <SetRow
                    key={i}
                    setNumber={i + 1}
                    weight={s.weight}
                    reps={s.reps}
                    onChange={val => updateSet(ex.id, i, val)}
                    onRemove={() => removeSet(ex.id, i)}
                  />
                ))}
              </div>
            )}
            <button
              onClick={() => addSet(ex.id)}
              className="w-full border border-dashed border-slate-600 hover:border-indigo-500 text-slate-400 hover:text-indigo-400 rounded-xl py-2.5 text-sm transition-colors"
            >
              + Add Set
            </button>
          </div>
        );
      })}
    </div>
  );
}
