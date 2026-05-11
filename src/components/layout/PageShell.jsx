export function PageShell({ children, title }) {
  return (
    <div className="min-h-screen bg-slate-900 pb-nav">
      {title && (
        <div className="px-4 pt-12 pb-4">
          <h1 className="text-2xl font-bold text-white">{title}</h1>
        </div>
      )}
      <div className="px-4">
        {children}
      </div>
    </div>
  );
}
