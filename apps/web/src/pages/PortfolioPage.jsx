import { useRef } from "react";
import { ArrowRightIcon } from "lucide-react";
import { DevHost } from "../components/dev/DevHost.jsx";
import { NodeField } from "../components/ui/NodeField.jsx";
import { PageLink, useReveal } from "../sections/about/AboutSections.jsx";
import { WorksGallery } from "../sections/portfolio/WorksGallery.jsx";

/** Work: every project, then Dev and the way to start one. */
export function PortfolioPage({ go, contactWith }) {
  const end = useReveal();
  const dev = useRef(null);
  return (
    <div className="tdp-glow tdp-wk-page">
      <NodeField className="pinned" />
      <WorksGallery contactWith={contactWith} />
      <section ref={end} className="tdp-ab tdp-ab-end tdp-wk-end" aria-label="Start a project">
        <div className="tdp-ab-wrap">
          <DevHost
            api={dev}
            className="tdp-ab-dev"
            size={0.36}
            hello="Which one did you like?"
            lines={[
              "Open a project. The thinking is inside.",
              "Own concepts are always marked. I check!",
              "Yours could be the next one here.",
            ]}
          />
          <div className="tdp-ab-cta" data-rv="">
            <div>
              <h2>
                Ideas are good. <span>Seeing them come to life is better.</span>
              </h2>
              <p>
                Open a project to see the challenge, the thinking and what was made. Own concepts are always
                marked.
              </p>
            </div>
            <div className="tdp-ab-ctabtns" onMouseEnter={() => dev.current.do("cheer")}>
              <PageLink to="contact" go={go} className="tdp-ab-btn">
                Start a project
                <span>
                  <ArrowRightIcon strokeWidth={2.5} />
                </span>
              </PageLink>
              <PageLink to="services" go={go} className="tdp-ab-btn ghost">
                See the services
              </PageLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
