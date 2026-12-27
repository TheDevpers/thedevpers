/**
 * Dark sheet with a glowing curved edge that sweeps across the screen between pages.
 */
export function PageCurtain({ phase }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] overflow-hidden ${phase ? "" : "invisible"}`}
    >
      {phase === "in" && (
        <div className="absolute left-1/2 top-0 h-[320vh] w-[240vw] -translate-x-1/2 animate-[tdp-sheet-in_.75s_cubic-bezier(.65,0,.35,1)_both]">
          <div className="absolute inset-[-6vh] rounded-[50%] bg-[#CFE7EA]/70 blur-[60px]" />
          <div className="absolute inset-0 rounded-[50%] bg-[var(--dark)] blur-[18px]" />
        </div>
      )}
      {phase === "out" && (
        <div className="absolute left-1/2 top-0 h-[260vh] w-[150vw] -translate-x-1/2 animate-[tdp-sheet-out_.95s_cubic-bezier(.55,0,.25,1)_both]">
          <div className="absolute inset-[-5vh] rounded-[50%] bg-[#CFE7EA]/60 blur-[60px]" />
          <div className="absolute inset-0 rounded-[50%] bg-[var(--dark)] blur-[18px]" />
        </div>
      )}
    </div>
  );
}
