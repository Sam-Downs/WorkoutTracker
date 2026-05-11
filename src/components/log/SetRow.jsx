export function SetRow({ setNumber, weight, reps, onChange, onRemove }) {
  return (
    <div className="flex items-center gap-2 py-2">
      <span className="text-slate-500 text-sm w-6 text-center flex-shrink-0">{setNumber}</span>
      <div className="flex-1 flex gap-2">
        <div className="flex-1 relative">
          <input
            type="text"
            inputMode="decimal"
            value={weight}
            onChange={e => onChange({ weight: e.target.value, reps })}
            placeholder="—"
            className="w-full bg-slate-700 rounded-lg px-3 py-2.5 text-white text-center focus:outline-none focus:ring-2 focus:ring-indigo-500 h-12"
          />
          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 text-xs pointer-events-none">lbs</span>
        </div>
        <div className="flex-1 relative">
          <input
            type="text"
            inputMode="numeric"
            value={reps}
            onChange={e => onChange({ weight, reps: e.target.value })}
            placeholder="—"
            className="w-full bg-slate-700 rounded-lg px-3 py-2.5 text-white text-center focus:outline-none focus:ring-2 focus:ring-indigo-500 h-12"
          />
          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 text-xs pointer-events-none">reps</span>
        </div>
      </div>
      <button
        onClick={onRemove}
        className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-red-400 transition-colors flex-shrink-0"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
