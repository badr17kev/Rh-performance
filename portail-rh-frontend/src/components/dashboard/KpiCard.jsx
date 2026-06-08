import { FiTrendingUp, FiArrowRight } from "react-icons/fi";

export default function KpiCard({ 
  title, 
  value, 
  icon, 
  trend, 
  variant = "default", 
  action 
}) {
  const isSolid = variant === "solid";

  return (
    <div 
      className={`relative overflow-hidden rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between min-h-[160px]
      ${isSolid ? "bg-primary-600 text-white border-transparent" : "bg-white text-slate-800"}`}
    >
      {/* Background Watermark Number */}
      <div 
        className={`absolute -right-4 -bottom-6 text-9xl font-bold select-none leading-none tracking-tighter pointer-events-none 
        ${isSolid ? "text-white/10" : "text-slate-50"}`}
      >
        {value}
      </div>

      {/* Header */}
      <div className="flex justify-between items-start relative z-10">
        <h3 className={`text-sm font-semibold tracking-wider uppercase ${isSolid ? "text-primary-100" : "text-slate-500"}`}>
          {title}
        </h3>
        <div className={isSolid ? "text-primary-200" : "text-slate-400"}>
          {icon}
        </div>
      </div>

      {/* Value & Footer */}
      <div className="relative z-10 mt-6">
        <div className="text-5xl font-bold tracking-tight mb-2">
          {value}
        </div>

        {trend && (
          <div className={`flex items-center text-xs font-semibold
            ${trend.type === "positive" ? "text-emerald-500" : ""}
            ${trend.type === "warning" ? "text-amber-500" : ""}
          `}>
            {trend.type === "positive" && <FiTrendingUp className="mr-1" />}
            {trend.type === "warning" && <span className="w-2 h-2 rounded-full bg-amber-500 mr-2 animate-pulse"></span>}
            <span>{trend.text}</span>
          </div>
        )}

        {action && (
          <button className={`mt-2 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg transition-colors w-full
            ${isSolid 
              ? "bg-white text-primary-700 hover:bg-slate-100" 
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
          >
            {action.label}
          </button>
        )}
      </div>
    </div>
  );
}
