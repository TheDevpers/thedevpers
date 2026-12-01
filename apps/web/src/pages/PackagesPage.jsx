import { useState } from "react";
import { ArrowRightIcon, CheckIcon, PlusIcon } from "lucide-react";
import { BrandMark } from "../components/brand/BrandMark.jsx";
import { Eyebrow } from "../components/ui/Eyebrow.jsx";
import { TiltCard } from "../components/ui/TiltCard.jsx";
import { PACKAGES, PACKAGE_EXTRAS } from "../data/packages.js";
import { BTN, CONTAINER, FONT_DISPLAY, GRADIENT_BG, GRADIENT_TEXT } from "../lib/theme.js";
export function PackagesPage({ go, contactWith }) {
  const [a, o] = useState([]);
  const r = (l) => o((s) => (s.includes(l) ? s.filter((u) => u !== l) : [...s, l]));
  return (
    <div className="text-[#F4F4F5]">
      <section className="relative overflow-hidden pb-16 pt-36 lg:pt-44">
        <div className={`${CONTAINER} grid items-center gap-12 lg:grid-cols-2`}>
          <div>
            <Eyebrow light={true}>Packages</Eyebrow>
            <h1
              className={`${FONT_DISPLAY} mt-5 text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl`}
            >
              Pick a starting point. <span className={GRADIENT_TEXT}>We'll shape it</span> around you.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#A1A1AA]">
              Every business is different, so we don't do one-size-fits-all pricing. Choose what fits best and
              we'll send you a custom quote.
            </p>
          </div>
          <div className="group relative mx-auto h-72 w-56 sm:h-80 sm:w-64">
            {[
              {
                cls: "bg-white/[0.05] border border-white/10",
                anim: "motion-safe:animate-[tdp-fan-l_1s_cubic-bezier(.2,.8,.2,1)_.3s_both]",
                label: "Starter",
                text: "text-[#F4F4F5]",
              },
              {
                cls: "bg-[#0B0A09]",
                anim: "motion-safe:animate-[tdp-fan-r_1s_cubic-bezier(.2,.8,.2,1)_.3s_both]",
                label: "Enterprise",
                text: "text-white",
              },
              {
                cls: `${GRADIENT_BG}`,
                anim: "",
                label: "Growth",
                text: "text-black",
              },
            ].map((l) => (
              <div className={`absolute inset-0 origin-bottom ${l.anim}`} key={l.label}>
                <div
                  className={`flex h-full flex-col justify-between rounded-3xl p-6 shadow-2xl shadow-zinc-900/20 transition-transform duration-500 group-hover:-translate-y-3 ${l.cls}`}
                >
                  <BrandMark mono={true} className={`h-8 w-auto self-start ${l.text} opacity-80`} />
                  {l.label === "Growth" && (
                    <span className={`${FONT_DISPLAY} text-3xl font-semibold ${l.text}`}>{l.label}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="pb-24 pt-8">
        <div className={`${CONTAINER} grid gap-6 lg:grid-cols-3`}>
          {PACKAGES.map((l) => {
            const s =
              l.tone === "brand"
                ? "bg-[#0B1012] border border-[#CFE7EA]/40 text-white shadow-[0_0_60px_-20px_rgba(207,231,234,0.5)]"
                : l.tone === "dark"
                  ? "bg-[#0B0A09] border border-white/10 text-white"
                  : "bg-white/[0.04] border border-white/10 text-white";
            const u = l.tone === "light" ? "text-[#A1A1AA]" : "text-white/80";
            return (
              <TiltCard key={l.name}>
                <div
                  className={`relative flex h-full flex-col overflow-hidden rounded-3xl p-8 shadow-xl shadow-zinc-900/10 ${s}`}
                >
                  {l.badge && (
                    <span className="absolute right-6 top-6 rounded-full bg-white px-3 py-1 text-xs font-semibold text-black">
                      {l.badge}
                    </span>
                  )}
                  <h2 className={`${FONT_DISPLAY} text-3xl font-semibold [transform:translateZ(30px)]`}>
                    {l.name}
                  </h2>
                  <p className={`mt-2 ${u}`}>{l.for}</p>
                  <ul className="mt-8 flex-1 space-y-3">
                    {l.includes.map((i) => (
                      <li className="flex items-center gap-3" key={i}>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full ${l.tone === "light" ? GRADIENT_BG : "bg-white/[0.05]"}`}
                        >
                          <CheckIcon className="h-3 w-3 text-white" strokeWidth={3} />
                        </span>
                        {i}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() =>
                      contactWith({
                        needs: [],
                        message: `I'm interested in the ${l.name} package.`,
                      })
                    }
                    className={`${l.tone === "light" ? BTN.dark : BTN.light} mt-10 w-full`}
                  >
                    Get a quote{" "}
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </section>
      <section className="pb-28">
        <div className={CONTAINER}>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-md sm:p-12">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <h2 className={`${FONT_DISPLAY} text-3xl font-semibold tracking-tight sm:text-4xl`}>
                  Or build your own.
                </h2>
                <p className="mt-2 text-[#A1A1AA]">
                  Tap everything you need. We'll put together a package just for you.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`${FONT_DISPLAY} flex h-12 w-12 items-center justify-center rounded-full text-lg font-semibold text-black ${GRADIENT_BG} motion-safe:animate-[tdp-bump_.45s_ease-out]`}
                  key={a.length}
                >
                  {a.length}
                </span>
                <span className="text-sm text-[#A1A1AA]">selected</span>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {PACKAGE_EXTRAS.map((l) => {
                const s = a.includes(l);
                return (
                  <button
                    type="button"
                    aria-pressed={s}
                    onClick={() => r(l)}
                    className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-colors ${s ? "border-transparent bg-white text-black motion-safe:animate-[tdp-pop_.35s_ease-out]" : "border-white/20 text-[#D4D4D8] hover:border-white"}`}
                    key={l}
                  >
                    {s ? <CheckIcon className="h-4 w-4 text-[#CFE7EA]" /> : <PlusIcon className="h-4 w-4" />}
                    {l}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              disabled={!a.length}
              onClick={() =>
                contactWith({
                  needs: a,
                  message: `I'd like a quote for: ${a.join(", ")}.`,
                })
              }
              className={`${BTN.brand} mt-10 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none`}
            >
              {a.length ? "Send me a quote" : "Pick at least one"}{" "}
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
          <p className="mt-10 text-center text-sm text-[#A1A1AA]">
            No hidden fees. No lock-in. You own everything we build.
          </p>
        </div>
      </section>
    </div>
  );
}
