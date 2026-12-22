import { Fragment } from "react";
import { AboutBrand, AboutIntro, AboutStories, AboutWhatWeDo } from "../sections/about/AboutSections.jsx";
import { TeamDiagram } from "../sections/team/TeamDiagram.jsx";

/** About us: who we are, the team (heads and their teams), what we do, how we build brands, stories. */
export function TeamPage({ go }) {
  return (
    <Fragment>
      <AboutIntro />
      <TeamDiagram />
      <AboutWhatWeDo go={go} />
      <AboutBrand />
      <AboutStories go={go} />
    </Fragment>
  );
}
