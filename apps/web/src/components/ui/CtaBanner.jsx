import { ArrowRightIcon } from "lucide-react";
import { BrandMark } from "../brand/BrandMark.jsx";
import { NavLink } from "./NavLink.jsx";
import { BTN, CONTAINER, FONT_DISPLAY } from "../../lib/theme.js";
export const CtaBanner = ({ title, go }) => (
  <section className="relative bg-[#040506] py-24">
    <div className={CONTAINER}>
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] bg-[radial-gradient(ellipse_at_50%_0%,rgba(207,231,234,0.28),transparent_65%)] px-6 py-16 text-center backdrop-blur-sm sm:px-12">
        <BrandMark mono={true} className="absolute -left-10 -top-10 h-64 w-auto text-white/10" />
        <BrandMark mono={true} className="absolute -bottom-16 -right-8 h-72 w-auto text-white/10" />
        <h2
          className={`${FONT_DISPLAY} relative mx-auto max-w-2xl text-balance text-3xl font-semibold text-white sm:text-5xl`}
        >
          {title}
        </h2>
        <p className="relative mx-auto mt-4 max-w-md text-zinc-400">
          Tell us what you need. We'll reply within one business day with honest advice and a clear quote.
        </p>
        <NavLink to="contact" go={go} className={`${BTN.brand} relative mt-8`}>
          Get a free quote{" "}
          <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </NavLink>
      </div>
    </div>
  </section>
);
