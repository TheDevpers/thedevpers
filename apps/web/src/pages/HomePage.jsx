import { Fragment } from "react";
import { ContactSheet } from "../components/contact/ContactSheet.jsx";
import { HeroJourney } from "../sections/home/HeroJourney.jsx";
import { RecentWorks } from "../sections/home/RecentWorks.jsx";
/** Home: hero intro + About us + What we do (HeroJourney) -> Our recent works -> Contact. */
export function HomePage({ go, playIntro, onIntroDone }) {
  return (
    <Fragment>
      <HeroJourney playIntro={playIntro} onDone={onIntroDone} go={go} />
      <RecentWorks go={go} />
      <ContactSheet go={go} />
    </Fragment>
  );
}
