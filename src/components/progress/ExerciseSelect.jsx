const typeOrder = ['Push', 'Pull', 'Legs'];

export function ExerciseSelect({ exercises, value, onChange }) {
  const grouped = typeOrder.reduce((acc, t) => {
    acc[t] = exercises.filter(e => e.workout_type === t);
    return acc;
  }, {});

  return (
    <select
      value={value || ''}
      onChange={e => onChange(e.target.value || null)}
      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none"
    >
      <option value="">Select an exercise…</option>
      {typeOrder.map(type => (
        <optgroup key={type} label={type}>
          {grouped[type].map(ex => (
            <option key={ex.id} value={ex.id}>{ex.name}</option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
