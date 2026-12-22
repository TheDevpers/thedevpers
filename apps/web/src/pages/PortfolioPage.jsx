import { Fragment, useState } from "react";
import { ClientTestimonials } from "../sections/portfolio/ClientTestimonials.jsx";
import { PortfolioRing } from "../sections/portfolio/PortfolioRing.jsx";
import { TestimonialModal } from "../sections/portfolio/TestimonialModal.jsx";
import { WorksGallery } from "../sections/portfolio/WorksGallery.jsx";

/** Works: the 3D client ring, the project gallery (filter by kind), then client testimonials; any client opens the same pop-up. */
export function PortfolioPage({ go, contactWith }) {
  const [open, setOpen] = useState(null);
  return (
    <Fragment>
      <PortfolioRing go={go} onOpen={setOpen} />
      <WorksGallery />
      <ClientTestimonials onOpen={setOpen} />
      {open !== null && (
        <TestimonialModal
          index={open}
          onClose={() => setOpen(null)}
          onPick={setOpen}
          contactWith={contactWith}
        />
      )}
    </Fragment>
  );
}
