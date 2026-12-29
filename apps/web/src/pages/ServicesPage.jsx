import { Fragment } from "react";
import { ServicesExtras } from "../sections/services/ServicesExtras.jsx";
import { ServicesFAQ } from "../sections/services/ServicesFAQ.jsx";
import { ServicesTouchpoint } from "../sections/services/ServicesTouchpoint.jsx";

/** Services: white card -> photo grid of all 11 services, the five services in words, client strip, selected work, why us, Q&A. */
export function ServicesPage({ go, contactWith }) {
  return (
    <Fragment>
      <ServicesTouchpoint contactWith={contactWith} />
      <ServicesExtras go={go} contactWith={contactWith} />
      <ServicesFAQ contactWith={contactWith} />
    </Fragment>
  );
}
