import { Fragment, useRef } from "react";
import { HEADS } from "../data/team.js";
import { useInView } from "../hooks/useInView.js";
import { ContactRow, Medallion, TeamTree } from "../sections/team/TeamTree.jsx";

/** One head's profile card; rises in when it scrolls into view. */
function HeadCard({ head, i }) {
  const ref = useRef(null);
  const on = useInView(ref, "0px 0px -10% 0px", true);
  return (
    <article
      ref={ref}
      className="tdp-tt-card"
      style={{
        "--accent": head.accent,
        opacity: on ? 1 : 0,
        transform: on ? "none" : "translateY(40px)",
        transition: `opacity .8s ease ${i * 0.1}s, transform .9s cubic-bezier(.2,.8,.2,1) ${i * 0.1}s`,
      }}
    >
      <div className="flex items-center gap-4">
        <Medallion head={head} size={64} />
        <div className="min-w-0">
          <p className="text-[12px] font-bold uppercase tracking-[0.18em]" style={{ color: head.accent }}>
            {head.role} · {head.title}
          </p>
          <h3 className="tdp-tt-card-name">{head.name}</h3>
        </div>
      </div>
      <p className="mt-5 text-[15px] leading-relaxed text-white/70">{head.line}</p>
      <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">Leads</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {head.teams.map((t) => (
          <span key={t} className="tdp-tt-chip dark">
            {t}
          </span>
        ))}
      </div>
      <div className="mt-6 border-t border-white/10 pt-5">
        <ContactRow head={head} dark />
      </div>
    </article>
  );
}

/** Team: the growing tree, then the three heads with their contact details. */
export function TeamPage() {
  return (
    <Fragment>
      <TeamTree />
      <section className="tdp-tt-meet relative bg-[#101828] pb-28 pt-24 text-white sm:pt-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="tdp-tt-eyebrow light">Meet the heads</p>
          <h2 className="tdp-tt-h2">
            Talk to the person <span>in charge.</span>
          </h2>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/65">
            Every project has a head who answers for it. Call, message or e-mail them directly.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {HEADS.map((h, i) => (
              <HeadCard key={h.id} head={h} i={i} />
            ))}
          </div>
        </div>
      </section>
    </Fragment>
  );
}
