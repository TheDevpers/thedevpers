import { Fragment, useEffect } from "react";
import { ContactSheet } from "../components/contact/ContactSheet.jsx";
import { HomeClients } from "../sections/home/HomeClients.jsx";
import { HomeHero } from "../sections/home/HomeHero.jsx";
import { HomeStory } from "../sections/home/HomeStory.jsx";
import { ScrollTrigger, useSmoothScroll } from "../sections/home/story/motion.js";
/** Home: first screen (HomeHero) -> the scroll story (HomeStory) -> partners and testimonials (HomeClients) -> Contact. */
export function HomePage({ go, playIntro }) {
  useSmoothScroll(!playIntro);
  // fonts and pictures change heights: measure the scenes again once everything has loaded
  useEffect(() => {
    let on = true;
    document.fonts?.ready.then(() => on && ScrollTrigger.refresh());
    return () => {
      on = false;
    };
  }, [playIntro]);
  return (
    <Fragment>
      <HomeHero go={go} playIntro={playIntro} />
      <HomeStory go={go} />
      <HomeClients />
      <ContactSheet go={go} />
    </Fragment>
  );
}
