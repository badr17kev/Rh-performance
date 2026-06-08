export default function FeedItem({ type, title, description, time }) {
  // Determine border color based on feed type
  let borderClasses = "border-slate-300";
  let titleClasses = "text-slate-600";
  
  if (type === "priority") {
    borderClasses = "border-red-500";
    titleClasses = "text-red-500";
  } else if (type === "warning") {
    borderClasses = "border-amber-400";
    titleClasses = "text-amber-500";
  } else if (type === "info") {
    borderClasses = "border-blue-400";
    titleClasses = "text-blue-500";
  }

  return (
    <div className={`pl-4 py-1 border-l-2 ${borderClasses} mb-6 relative`}>
      <h4 className={`text-xs font-bold uppercase tracking-wider mb-1 ${titleClasses}`}>
        {title}
      </h4>
      <p className="text-sm text-slate-700 font-medium leading-relaxed mb-2">
        {description}
      </p>
      <span className="text-xs text-slate-400 font-medium">
        {time}
      </span>
    </div>
  );
}
