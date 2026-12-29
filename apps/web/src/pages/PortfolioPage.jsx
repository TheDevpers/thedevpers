import { NodeField } from "../components/ui/NodeField.jsx";
import { PortfolioRing } from "../sections/portfolio/PortfolioRing.jsx";
import { WorksGallery } from "../sections/portfolio/WorksGallery.jsx";
import { OPEN_TESTIMONIAL_KEY } from "./TeamPage.jsx";

/**
 * Works: the 3D client ring, then the project gallery (filter by kind of work).
 * Client testimonials live on the About page: a click on a client in the ring opens theirs there.
 */
export function PortfolioPage({ go, contactWith }) {
  const openTestimonial = (i) => {
    sessionStorage.setItem(OPEN_TESTIMONIAL_KEY, String(i));
    go("about");
  };
  return (
    <div data-light="" className="tdp-lightpage">
      {/* one background behind the whole page: it stands still while everything scrolls over it */}
      <NodeField className="pinned" light />
      <PortfolioRing go={go} onOpen={openTestimonial} />
      <WorksGallery contactWith={contactWith} />
    </div>
  );
}
