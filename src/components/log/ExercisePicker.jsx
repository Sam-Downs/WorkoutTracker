export function ExercisePicker({ exercises, selectedIds, onToggle, onContinue }) {
  return (
    <div>
      <p className="text-slate-400 text-sm mb-4">Select the exercises you'll do today.</p>
      <div className="space-y-2 mb-6">
        {exercises.map(ex => {
          const checked = selectedIds.has(ex.id);
          return (
            <label
              key={ex.id}
              className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-colors ${
                checked ? 'bg-indigo-600/30 border border-indigo-500' : 'bg-slate-800 border border-slate-700'
              }`}
            >
              <input
                type="checkbox"
                className="sr-only"
                checked={checked}
                onChange={() => onToggle(ex.id)}
              />
              <div className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border-2 transition-colors ${
                checked ? 'bg-indigo-500 border-indigo-500' : 'border-slate-500'
              }`}>
                {checked && (
                  <svg viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth={2} className="w-3 h-3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l3 3 5-5" />
                  </svg>
                )}
              </div>
              <span className="text-white font-medium">{ex.name}</span>
            </label>
          );
        })}
      </div>
      <button
        onClick={onContinue}
        disabled={selectedIds.size === 0}
        className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-2xl transition-colors"
      >
        Log Sets →
      </button>
    </div>
  );
}
