import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, RotateCcwIcon } from "lucide-react";
import { DevHost } from "../../components/dev/DevHost.jsx";
import { calm } from "../../components/dev/play.js";
import { WhatsAppIcon } from "../../components/contact/SocialButtons.jsx";
import { whatsapp } from "../../data/contact.js";
import { GROUPS, range, rangeText } from "../../data/estimate.js";

/** What Dev says after an answer, one after the other. */
const QUIPS = [
  "Nice choice!",
  "Good, I like it.",
  "Got it!",
  "Ooh, this will look good.",
  "Perfect.",
  "Noted!",
];
const POKES = [
  "Hey, that tickles!",
  "Every answer gives me a new block.",
  "The full price? Ask my team, they are nice.",
  "I do not bite. I am a robot.",
];
const BLOCKS = 6; // how many colours and shapes the blocks have (packages.css)

/**
 * Packages: Dev asks a few easy questions, one at a time. Every answer puts a block under his feet.
 * At the end he shows a rough price range (data/estimate.js), never the full price: for that people
 * talk to us in person, on WhatsApp or with the contact form, where their answers go along.
 */
export function AskPrice({ contactWith }) {
  const [group, setGroup] = useState(null);
  const [kind, setKind] = useState(null);
  const [picks, setPicks] = useState([]); // for each question the numbers of the chosen options
  const [many, setMany] = useState([]); // being ticked now
  const dev = useRef(null);
  const box = useRef(null);
  const title = useRef(null);
  const blocks = useRef(null);
  const began = useRef(false);

  const step = kind ? 2 + picks.length : group ? 1 : 0;
  const question = kind?.questions[picks.length];
  const done = Boolean(kind) && !question;
  const total = kind ? 2 + kind.questions.length : 6;

  const answers = useMemo(
    () =>
      kind
        ? kind.questions
            .slice(0, picks.length)
            .map((q, i) => [q.ask, picks[i].map((k) => q.options[k].name).join(", ") || "Nothing extra"])
        : [],
    [kind, picks],
  );
  const price = done ? rangeText(kind, range(kind, picks)) : "";

  // Dev stands on the blocks and reacts
  useEffect(() => {
    const one = blocks.current.firstElementChild;
    dev.current.floor(step * (one ? one.offsetHeight : 0));
    if (!began.current) {
      began.current = true;
      return;
    }
    dev.current.mood(done ? "point" : step === 0 ? "stand" : question?.many ? "think" : "point");
    // the new question is read out and stays in sight
    title.current.focus({ preventScroll: true });
    const top = box.current.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.5) {
      window.scrollTo({
        top: window.scrollY + top - (window.innerWidth < 1024 ? 84 : 96),
        behavior: calm() ? "auto" : "smooth",
      });
    }
  }, [step, done, question]);

  const react = (n) => {
    dev.current.do("hop");
    dev.current.say(QUIPS[n % QUIPS.length]);
  };
  const answer = (list) => {
    const next = [...picks, list];
    setPicks(next);
    setMany([]);
    if (next.length === kind.questions.length) {
      dev.current.do("cheer");
      dev.current.say("Ta-da! Here is a taste of the price.");
    } else {
      react(next.length + 1);
    }
  };
  const back = () => {
    setMany([]);
    if (picks.length) {
      setPicks(picks.slice(0, -1));
    } else if (kind) {
      setKind(null);
    } else {
      setGroup(null);
    }
    dev.current.say("No problem, one step back.");
  };
  const again = () => {
    setGroup(null);
    setKind(null);
    setPicks([]);
    setMany([]);
    dev.current.do("dance");
    dev.current.say("Again! What do you need?");
  };

  const lines = answers.map(([q, a]) => `• ${q} ${a}`);
  const text = done
    ? [
        `Hi! I answered Dev's questions about: ${kind.name}.`,
        ...lines,
        `Rough estimate: ${price}`,
        "Can we talk about the full price?",
      ].join("\n")
    : "";
  const talk = () =>
    contactWith({
      needs: [group.need],
      message: "Hi! I answered Dev's questions. Can we talk about the full price?",
      // travels separately, so our answers always reach the inbox
      quote: {
        service: kind.name,
        lines,
        items: answers,
        total: kind.per ? "" : price,
        monthly: kind.per ? price : "",
      },
    });

  const cards = kind
    ? question?.options.map((o, i) => ({
        ...o,
        on: question.many && many.includes(i),
        pick: () =>
          question.many
            ? setMany(many.includes(i) ? many.filter((x) => x !== i) : [...many, i])
            : answer([i]),
      }))
    : group
      ? group.kinds.map((x) => ({
          ...x,
          pick: () => {
            setKind(x);
            react(1);
          },
        }))
      : GROUPS.map((x) => ({
          ...x,
          pick: () => {
            setGroup(x);
            react(0);
          },
        }));

  return (
    <div ref={box} className="ap">
      <div className="ap-stage">
        <DevHost
          api={dev}
          className="light"
          size={(w) => (w < 300 ? 0.29 : 0.46)}
          at={0.36}
          room={(w) => (w < 300 ? Infinity : 44)}
          hello="Hi! Answer me a few questions."
          lines={POKES}
        />
        <div ref={blocks} aria-hidden="true" className="ap-blocks">
          {Array.from({ length: 2 + 4 }, (_, i) => (
            <i key={i} className={`b${i % BLOCKS} ${i < step ? "in" : ""}`} style={{ "--i": i }} />
          ))}
        </div>
      </div>

      <div className="ap-panel">
        <div className="ap-top">
          <p>{done ? "Your estimate" : `Question ${step + 1}${kind ? ` of ${total}` : ""}`}</p>
          {step > 0 && (
            <button type="button" onClick={done ? again : back}>
              {done ? <RotateCcwIcon /> : <ArrowLeftIcon />}
              {done ? "Start again" : "Back"}
            </button>
          )}
        </div>

        <div key={step} className="ap-in">
          {done ? (
            <>
              <h2 ref={title} tabIndex={-1}>
                {kind.name}: about
              </h2>
              <p className="ap-price">{price}</p>
              <p className="ap-note">
                This is a rough idea, not the full price. The full price depends on the details, so
                let&rsquo;s talk about it in person. It is free.
                {kind.note && ` ${kind.note}`}
              </p>
              <div className="ap-btns">
                <a className="ap-go" href={whatsapp(text)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Get the full price on WhatsApp
                </a>
                <button type="button" className="ap-go line" onClick={talk}>
                  Write to us <ArrowRightIcon />
                </button>
              </div>
              <dl className="ap-list">
                <div>
                  <dt>Usual time</dt>
                  <dd>{kind.time}</dd>
                </div>
                {answers.map(([q, a]) => (
                  <div key={q}>
                    <dt>{q}</dt>
                    <dd>{a}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <>
              <h2 ref={title} tabIndex={-1}>
                {kind ? question.ask : group ? group.ask : "What do you need?"}
              </h2>
              {question?.many && <p className="ap-hint">Pick as many as you like.</p>}
              <div className="ap-cards">
                {cards.map((c, i) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={c.pick}
                    aria-pressed={question?.many ? c.on : undefined}
                    className={c.on ? "on" : ""}
                    style={{ "--i": i }}
                  >
                    <span>
                      <b>{c.name}</b>
                      {c.hint && <small>{c.hint}</small>}
                    </span>
                    <u>{question?.many ? <CheckIcon strokeWidth={3} /> : <ArrowRightIcon />}</u>
                  </button>
                ))}
              </div>
              {question?.many && (
                <button type="button" className="ap-go" onClick={() => answer([...many].sort())}>
                  {many.length ? "Next" : "Nothing extra"} <ArrowRightIcon />
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
