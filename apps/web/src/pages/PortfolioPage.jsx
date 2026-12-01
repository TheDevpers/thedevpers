import { Fragment } from "react";
import { Eyebrow } from "../components/ui/Eyebrow.jsx";
import { CONTAINER, FONT_DISPLAY } from "../lib/theme.js";
import { PortfolioRing } from "../sections/portfolio/PortfolioRing.jsx";
import { ProjectGallery } from "../sections/portfolio/ProjectGallery.jsx";
export function PortfolioPage({ go }) {
  return (
    <Fragment>
      <PortfolioRing go={go} />
      <section className="relative py-24 lg:py-32">
        <div className={CONTAINER}>
          <Eyebrow>Portfolio</Eyebrow>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <h1
              className={`${FONT_DISPLAY} text-balance text-5xl font-semibold leading-[1.02] tracking-tight text-[#FFFFFF] sm:text-7xl`}
            >
              Work we're{" "}
              <span className="italic text-transparent [-webkit-text-stroke:1.5px_#CFE7EA]">proud</span> of.
            </h1>
            <p className="max-w-sm text-lg leading-relaxed text-[#A1A1AA]">
              Real projects for real businesses. Hover over a name to take a peek.
            </p>
          </div>
          <div className="mt-16">
            <ProjectGallery />
          </div>
        </div>
      </section>
    </Fragment>
  );
}
