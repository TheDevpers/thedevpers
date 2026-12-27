import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { DownloadIcon, InstagramIcon, MailIcon, Share2Icon, XIcon } from "lucide-react";
import { EMAIL, INSTAGRAM, whatsapp } from "../../data/contact.js";
import { money } from "../../data/pricing.js";
import { FONT_MONO } from "../../lib/theme.js";
import { WhatsAppIcon } from "../../components/contact/SocialButtons.jsx";

const today = () =>
  new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/** All the rows of the package, as [label, price text]. */
function rows(est) {
  return [
    ...est.once.map(([k, v]) => [k, money(v)]),
    ...est.month.map(([k, v]) => [k, `${money(v)} / month`]),
  ];
}

/** Plain-text version (WhatsApp / e-mail). */
export function packageText(track, est, ref) {
  return [
    `My package from The Devpers (${ref})`,
    `${track.name} · ${today()}`,
    "",
    ...rows(est).map(([k, v]) => `• ${k}: ${v}`),
    "",
    ...(est.total ? [`One-time estimate: ${money(est.total)}`] : []),
    ...(est.monthTotal ? [`Monthly: ${money(est.monthTotal)}`] : []),
  ].join("\n");
}

/**
 * Draws the package as a picture (PNG) so the visitor can keep it or send it to us.
 * Everything is drawn on a canvas: no screenshot permission or extra library needed.
 */
async function drawPackage(track, est, ref) {
  try {
    await document.fonts?.ready;
  } catch {
    /* fonts not ready: system fonts are fine */
  }
  const W = 1080;
  const pad = 80;
  const list = rows(est);
  const H = 520 + list.length * 64 + (est.total && est.monthTotal ? 230 : 160) + 200;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d");
  const sans = "'Bricolage Grotesque', 'Manrope', system-ui, sans-serif";
  const mono = "'JetBrains Mono', ui-monospace, monospace";

  // background + header band
  g.fillStyle = "#e9f1f5";
  g.fillRect(0, 0, W, H);
  g.fillStyle = "#121214";
  g.fillRect(0, 0, W, 300);
  g.fillStyle = "#9B0B38";
  g.fillRect(0, 296, W, 8);

  g.fillStyle = "#ffffff";
  g.font = `700 44px ${sans}`;
  g.fillText("thedevpers", pad, 110);
  g.fillStyle = "rgba(255,255,255,0.55)";
  g.font = `500 20px ${mono}`;
  g.fillText("CODE • CREATE • ELEVATE", pad, 146);
  g.textAlign = "right";
  g.fillText(ref, W - pad, 110);
  g.fillText(today(), W - pad, 146);
  g.textAlign = "left";
  g.fillStyle = "#ffffff";
  g.font = `600 64px ${sans}`;
  g.fillText("Your package", pad, 250);

  // service
  let y = 390;
  g.fillStyle = "#8F0B36";
  g.font = `500 22px ${mono}`;
  g.fillText(track.name.toUpperCase(), pad, y);
  y += 50;

  // lines
  g.font = `500 30px ${sans}`;
  list.forEach(([k, v]) => {
    g.fillStyle = "#3f3f46";
    let label = k;
    while (g.measureText(label).width > W - pad * 2 - 340 && label.length > 4) {
      label = `${label.slice(0, -2)}…`;
    }
    g.fillText(label, pad, y);
    g.fillStyle = "#121214";
    g.textAlign = "right";
    g.font = `500 26px ${mono}`;
    g.fillText(v, W - pad, y);
    g.textAlign = "left";
    g.font = `500 30px ${sans}`;
    g.fillStyle = "rgba(0,0,0,0.08)";
    g.fillRect(pad, y + 22, W - pad * 2, 2);
    y += 64;
  });

  // totals
  y += 50;
  if (est.total) {
    g.fillStyle = "#6f6f76";
    g.font = `500 22px ${mono}`;
    g.fillText("ONE-TIME ESTIMATE", pad, y);
    g.fillStyle = "#121214";
    g.font = `700 72px ${sans}`;
    g.fillText(money(est.total), pad, y + 78);
    y += 140;
  }
  if (est.monthTotal) {
    g.fillStyle = "#6f6f76";
    g.font = `500 22px ${mono}`;
    g.fillText("MONTHLY", pad, y);
    g.fillStyle = "#8F0B36";
    g.font = `700 52px ${sans}`;
    g.fillText(`${money(est.monthTotal)} / month`, pad, y + 62);
    y += 110;
  }

  // footer
  g.fillStyle = "#121214";
  g.fillRect(0, H - 150, W, 150);
  g.fillStyle = "rgba(255,255,255,0.6)";
  g.font = `400 22px ${sans}`;
  g.fillText("An estimate, not a final quote. We confirm the price after a free call.", pad, H - 92);
  g.fillStyle = "#ffffff";
  g.font = `500 22px ${mono}`;
  g.fillText(`${EMAIL}  ·  WhatsApp 9741669109  ·  @${INSTAGRAM || "thedevpers"}`, pad, H - 50);

  return new Promise((res) => c.toBlob((b) => res(b), "image/png"));
}

/**
 * "View your package": the full package on one card, a button to save it as a picture
 * (or share it straight to WhatsApp on phones) and a note to send it to us if the e-mail
 * form ever fails.
 */
export function PackageView({ track, est, refId, onClose, onSend }) {
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const text = packageText(track, est, refId);
  const file = `the-devpers-package-${refId}.png`;

  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = "hidden";
    try {
      setCanShare(
        !!navigator.canShare?.({ files: [new File([new Blob()], "x.png", { type: "image/png" })] }) &&
          matchMedia("(pointer: coarse)").matches,
      );
    } catch {
      setCanShare(false);
    }
    return () => {
      window.removeEventListener("keydown", k);
      html.style.overflow = before;
    };
  }, [onClose]);

  const save = async () => {
    setBusy(true);
    const blob = await drawPackage(track, est, refId);
    setBusy(false);
    if (!blob) {
      return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    setSaved(true);
  };
  const share = async () => {
    setBusy(true);
    const blob = await drawPackage(track, est, refId);
    setBusy(false);
    try {
      await navigator.share({ files: [new File([blob], file, { type: "image/png" })], text });
      setSaved(true);
    } catch {
      /* closed the share sheet */
    }
  };

  const btn =
    "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13.5px] font-semibold transition-colors";
  return createPortal(
    <div
      className="tdp-tm fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Your package"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="tdp-tm-bg absolute inset-0 cursor-default bg-[#121214]/55 backdrop-blur-[6px]"
      />
      <div className="tdp-tm-panel relative max-h-[94svh] w-full max-w-[560px] overflow-auto rounded-[22px] bg-[var(--ice)] text-[#121214] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.6)]">
        {/* the package card */}
        <div className="bg-[#121214] px-6 pb-6 pt-6 text-white sm:px-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="tdp-name text-[20px] font-bold tracking-[-0.02em]">thedevpers</p>
              <p className={`${FONT_MONO} text-[10px] tracking-[0.2em] text-white/50`}>
                CODE • CREATE • ELEVATE
              </p>
            </div>
            <div className="flex items-start gap-3">
              <p className={`${FONT_MONO} text-right text-[11px] leading-relaxed text-white/55`}>
                {refId}
                <br />
                {today()}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
          <h3 className="mt-7 text-[clamp(1.9rem,6vw,2.6rem)] font-semibold leading-none tracking-[-0.04em]">
            Your package
          </h3>
        </div>
        <div className="h-1 bg-[#9B0B38] bg-fabric" />
        <div className="px-6 pb-6 pt-5 sm:px-8">
          <p className={`${FONT_MONO} text-[11px] uppercase tracking-[0.22em] text-[#8F0B36]`}>
            {track.name}
          </p>
          <ul className="mt-3 divide-y divide-black/[0.07]">
            {rows(est).map(([k, v]) => (
              <li key={k} className="flex items-baseline justify-between gap-4 py-2.5 text-[14.5px]">
                <span className="text-[#3f3f46]">{k}</span>
                <span className={`${FONT_MONO} flex-none text-[13px]`}>{v}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {est.total > 0 && (
              <div>
                <p className={`${FONT_MONO} text-[10.5px] uppercase tracking-[0.22em] text-[#6f6f76]`}>
                  One-time estimate
                </p>
                <p className="text-[2rem] font-semibold leading-tight tracking-[-0.04em]">
                  {money(est.total)}
                </p>
              </div>
            )}
            {est.monthTotal > 0 && (
              <div>
                <p className={`${FONT_MONO} text-[10.5px] uppercase tracking-[0.22em] text-[#6f6f76]`}>
                  Monthly
                </p>
                <p className="text-[1.5rem] font-semibold leading-tight tracking-[-0.03em] text-[#8F0B36]">
                  {money(est.monthTotal)} / month
                </p>
              </div>
            )}
          </div>

          {/* save it */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={save}
              disabled={busy}
              className={`${btn} bg-[#121214] text-white hover:bg-[#9B0B38] hover:bg-fabric hover:text-white disabled:opacity-50`}
            >
              <DownloadIcon className="h-4 w-4" /> {busy ? "Making picture…" : "Save as picture"}
            </button>
            {canShare && (
              <button
                type="button"
                onClick={share}
                disabled={busy}
                className={`${btn} border border-black/15 bg-white hover:border-black/40 disabled:opacity-50`}
              >
                <Share2Icon className="h-4 w-4" /> Share picture
              </button>
            )}
            <button
              type="button"
              onClick={onSend}
              className={`${btn} bg-[#9B0B38] bg-fabric text-white hover:bg-none hover:bg-[#121214] hover:text-white`}
            >
              Send this estimate
            </button>
          </div>
          {saved && (
            <p className="mt-2 text-[12.5px] text-[#15803d]">Saved. Check your downloads or photos.</p>
          )}

          {/* if e-mail fails */}
          <div className="mt-6 rounded-[14px] border border-[#E2D2CA] bg-[#F8F2EE] p-4">
            <p className="text-[14px] font-semibold">In case our e-mail form doesn't work</p>
            <p className="mt-1 text-[13.5px] leading-snug text-[#52525b]">
              Save the picture and send it to us on WhatsApp, Instagram or e-mail, with your name and number.
              We'll reply with your quote.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={whatsapp(text)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} bg-[#25D366] text-[#0b2e17] hover:bg-[#1fb457]`}
              >
                <WhatsAppIcon /> WhatsApp
              </a>
              {INSTAGRAM && (
                <a
                  href={`https://ig.me/m/${INSTAGRAM}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${btn} border border-black/15 bg-white hover:border-black/40`}
                >
                  <InstagramIcon className="h-4 w-4" /> Instagram
                </a>
              )}
              <a
                href={`mailto:${EMAIL}?subject=${encodeURIComponent(`My package (${refId})`)}&body=${encodeURIComponent(`${text}\n\n(Picture attached)`)}`}
                className={`${btn} border border-black/15 bg-white hover:border-black/40`}
              >
                <MailIcon className="h-4 w-4" /> E-mail
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
