export function Wafer({ book, className = "" }) {
  const _Component0 = book.icon;
  return (
    <div className={`relative aspect-square rounded-full ${className}`}>
      <div
        className="absolute inset-0 rounded-full shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8)]"
        style={{
          background: `conic-gradient(from 20deg, #0B1012, ${book.color}66, ${book.color} 18%, #20292C 30%, #0B1012 45%, ${book.color}55, #FFFFFF 70%, ${book.color} 82%, #0B1012)`,
        }}
      />
      <div className="absolute inset-[3%] overflow-hidden rounded-full bg-[linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] bg-[size:9%_9%] [mask-image:radial-gradient(circle,black_68%,transparent_70%)]" />
      <div className="absolute inset-[3%] rounded-full border border-white/20" />
      <div className="absolute inset-[34%] flex items-center justify-center rounded-[18%] border border-white/30 bg-[#0B1012]/90">
        <_Component0
          className="h-[45%] w-[45%]"
          style={{
            color: book.color,
          }}
          strokeWidth={1.5}
        />
      </div>
      <div className="absolute left-1/2 top-[1.5%] h-[3%] w-[8%] -translate-x-1/2 rounded-b-full bg-[#040506]" />
    </div>
  );
}
