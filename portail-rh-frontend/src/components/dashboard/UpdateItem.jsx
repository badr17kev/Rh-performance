export default function UpdateItem({ initials, name, department, status }) {
  // Determine badge styles based on status
  let badgeClasses = "bg-slate-100 text-slate-600";
  if (status === "ACTIF") badgeClasses = "bg-emerald-100 text-emerald-700";
  else if (status === "AVANCEMENT") badgeClasses = "bg-amber-100 text-amber-700";
  else if (status === "NOTATION") badgeClasses = "bg-blue-100 text-blue-700";

  return (
    <div className="flex items-center justify-between p-4 border border-slate-100 rounded-xl bg-white hover:border-slate-200 transition-colors cursor-pointer">
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
          {initials}
        </div>
        
        {/* Info */}
        <div className="flex flex-col">
          <span className="font-semibold text-slate-800 text-sm">{name}</span>
          <span className="text-xs text-slate-500">{department}</span>
        </div>
      </div>

      {/* Status Badge */}
      <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${badgeClasses}`}>
        {status}
      </div>
    </div>
  );
}
