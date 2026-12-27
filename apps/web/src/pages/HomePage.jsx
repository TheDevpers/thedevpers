import { Fragment, useEffect } from "react";
import { ContactSheet } from "../components/contact/ContactSheet.jsx";
import { HomeHero } from "../sections/home/HomeHero.jsx";
import { HomeStory } from "../sections/home/HomeStory.jsx";
import { ScrollTrigger, useSmoothScroll } from "../sections/home/story/motion.js";
/** Home: loading screen + hero (HomeHero) -> the scroll story (HomeStory) -> Contact. */
export function HomePage({ go, playIntro, onIntroDone }) {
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
      <HomeHero go={go} playIntro={playIntro} onDone={onIntroDone} />
      <HomeStory go={go} />
      <ContactSheet go={go} />
    </Fragment>
  );
}
