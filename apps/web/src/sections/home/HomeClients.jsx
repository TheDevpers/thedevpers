import { useEffect, useRef, useState } from "react";
import { PlayIcon, Volume2Icon, VolumeXIcon } from "lucide-react";
import { CLIENTS } from "../../data/projects.js";
import { TESTIMONIALS } from "../../data/testimonials.js";
import { useInView } from "../../hooks/useInView.js";
import { photo } from "../services/servicePhotos.js";

/** One client. Their video plays only while the card is open; without one the space says so. */
function Card({ t, open, onOpen, onClose }) {
  const film = useRef(null);
  const touch = useRef(false);
  const [muted, setMuted] = useState(false);
  useEffect(() => {
    const v = film.current;
    if (!v) {
      return;
    }
    if (!open) {
      v.pause();
      return;
    }
    v.muted = false;
    setMuted(false);
    v.play().catch((e) => {
      // browsers allow sound only after the visitor has clicked somewhere: start silent
      if (e.name === "NotAllowedError") {
        v.muted = true;
        setMuted(true);
        v.play().catch(() => {});
      }
    });
  }, [open]);
  const click = () => {
    if (!open) {
      onOpen();
    } else if (touch.current) {
      onClose();
    } else if (film.current) {
      film.current.muted = !muted;
      setMuted(!muted);
    }
  };
  const Sound = muted ? VolumeXIcon : Volume2Icon;
  return (
    <button
      type="button"
      className={`hc-card${open ? " on" : ""}`}
      aria-label={t.video ? `Play ${t.name}'s video testimonial` : `${t.name}: video testimonial coming soon`}
      onPointerDown={(e) => (touch.current = e.pointerType === "touch")}
      onPointerEnter={(e) => e.pointerType !== "touch" && onOpen()}
      onPointerLeave={(e) => e.pointerType !== "touch" && onClose()}
      onFocus={(e) => e.target.matches(":focus-visible") && onOpen()}
      onBlur={onClose}
      onClick={click}
    >
      <img src={photo(t.photo)} alt="" loading="lazy" draggable={false} />
      {t.video && <video ref={film} src={t.video} preload="none" playsInline loop />}
      <span className="hc-play">
        {open && t.video ? <Sound /> : <PlayIcon />}
        {open && !t.video && <i>Video coming soon</i>}
        {open && t.video && muted && <i>Click for sound</i>}
      </span>
      <span className="hc-name">
        <b>{t.name}</b>
        <small>{t.kind}</small>
      </span>
    </button>
  );
}

/** Home, just before Contact: our partners' names running past, and their video testimonials. */
export function HomeClients() {
  const strip = useRef(null);
  const seen = useInView(strip);
  const [open, setOpen] = useState(-1);
  return (
    <section data-flow="" className="hc tdp-glow">
      <h2>Our trusted partners</h2>
      <div ref={strip} className={`hc-strip${seen ? "" : " rest"}`}>
        {[0, 1].map((k) => (
          <ul key={k} aria-hidden={k === 1 || undefined}>
            {CLIENTS.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        ))}
      </div>
      <div className="hc-head">
        <h3>Client testimonials</h3>
        <p>
          <span className="only-fine">Hover over</span>
          <span className="only-touch">Tap</span> a client to play their video.
        </p>
      </div>
      <div className="hc-cards">
        {TESTIMONIALS.map((t, i) => (
          <Card
            key={t.name}
            t={t}
            open={open === i}
            onOpen={() => setOpen(i)}
            onClose={() => setOpen((o) => (o === i ? -1 : o))}
          />
        ))}
      </div>
    </section>
  );
}
