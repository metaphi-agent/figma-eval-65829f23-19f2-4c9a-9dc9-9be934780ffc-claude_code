interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function ChartCard({ title, children, className = '' }: ChartCardProps) {
  return (
    <div className={`bg-[#393D52] rounded-[24px] p-4 shadow-[40px_40px_100px_rgba(10,20,57,0.4)] ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-semibold text-base">{title}</h3>
        <button className="text-[#8B90A0] text-xs font-medium hover:text-white transition-colors">
          MORE
        </button>
      </div>
      <div className="p-2">
        {children}
      </div>
    </div>
  );
}
