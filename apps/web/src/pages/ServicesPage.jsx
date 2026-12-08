import { Fragment } from "react";
import { ServicesExtras } from "../sections/services/ServicesExtras.jsx";
import { ServicesTouchpoint } from "../sections/services/ServicesTouchpoint.jsx";

/** Services: white card -> photo grid of all 11 services, client strip, selected work, why us. */
export function ServicesPage({ go, contactWith }) {
  return (
    <Fragment>
      <ServicesTouchpoint contactWith={contactWith} />
      <ServicesExtras go={go} contactWith={contactWith} />
    </Fragment>
  );
}
