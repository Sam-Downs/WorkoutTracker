const types = [
  { id: 'Push', emoji: '💪', color: 'from-rose-600 to-orange-500', desc: 'Chest · Shoulders · Triceps' },
  { id: 'Pull', emoji: '🏋️', color: 'from-blue-600 to-cyan-500', desc: 'Back · Biceps · Rear Delts' },
  { id: 'Legs', emoji: '🦵', color: 'from-emerald-600 to-teal-500', desc: 'Quads · Hamstrings · Calves' },
];

export function WorkoutTypeSelector({ onSelect }) {
  return (
    <div className="space-y-3">
      <p className="text-slate-400 text-sm mb-4">What are you training today?</p>
      {types.map(({ id, emoji, color, desc }) => (
        <button
          key={id}
          onClick={() => onSelect(id)}
          className={`w-full bg-gradient-to-r ${color} rounded-2xl p-5 text-left active:scale-95 transition-transform`}
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">{emoji}</span>
            <div>
              <p className="text-white font-bold text-xl">{id}</p>
              <p className="text-white/70 text-sm">{desc}</p>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
