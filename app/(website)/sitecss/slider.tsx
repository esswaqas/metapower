 "use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Art, { ArtType } from '../../Components/Art'
import WhatsAppButton from '../../Components/whatsappbutton'
 
 


 
 
 
 

const slides: { label: string; title: string; accent: string; sub: string; art: ArtType; glow: string }[] = [
  { label: "NOW IN STOCK", title: "Power your home with", accent: "solar", sub: "Hybrid inverters from Rs. 185,000", art: "inverter", glow: "#3b82f6" },
  { label: "LOAD SHEDDING SOLUTION", title: "Backup that never", accent: "stops", sub: "LiFePO4 batteries from Rs. 320,000", art: "battery", glow: "#22c55e" },
  { label: "HOT DEAL", title: "Panels at the best", accent: "price", sub: "Mono 550W panels at Rs. 36,500", art: "panel", glow: "#f59e0b" },
];

export default function Slider() {
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(true);
  const go = (n: number) => setI((n + slides.length) % slides.length);

  useEffect(() => {
    if (!play) return;
    const t = setTimeout(() => setI((i + 1) % slides.length), 5000);
    return () => clearTimeout(t);
  }, [i, play]);

  return (
    <section className="hs" aria-roledescription="carousel">
      <style>{`
        .hs { position:relative; display:grid; overflow:hidden; border-radius:16px; margin-bottom:3.5rem; color:#fff; background:#0b1020; }
        .hs-item { grid-area:1/1; display:flex; align-items:center; justify-content:space-between; min-height:420px; padding:3rem clamp(1.5rem,6vw,5rem);
          opacity:0; visibility:hidden; transition:opacity .8s, visibility .8s; }
        .hs-item.on { opacity:1; visibility:visible; }
        .hs-label { font-size:.72rem; letter-spacing:.12em; opacity:.7; margin-bottom:1rem; }
        .hs h2 { font-size:clamp(2rem,5vw,3.6rem); font-weight:800; line-height:1.08; max-width:11ch; }
        .hs h2 em { font-style:normal; background:linear-gradient(90deg,#60a5fa,#c084fc); -webkit-background-clip:text; background-clip:text; color:transparent; }
        .hs p { font-size:1.05rem; margin:1rem 0 1.5rem; }
        .hs-btn { display:inline-flex; gap:.6rem; align-items:center; color:#fff; text-decoration:none; font-weight:600; font-size:.85rem; letter-spacing:.06em;
          padding:.8rem 1.6rem; border:2px solid #4f8cff; border-radius:8px; transition:background .25s, transform .25s; }
        .hs-btn:hover { background:#4f8cff; color:#fff; transform:translateX(4px); }
        .hs-art { width:min(380px,40%); aspect-ratio:1; padding:2.5rem; border-radius:50%; background:#ffffff14; transform:scale(.9); transition:transform 1s; }
        .hs-item.on .hs-art { transform:none; }
        .hs-ctl { position:absolute; right:24px; bottom:22px; display:flex; align-items:center; gap:.4rem; }
        .hs-pill { display:flex; align-items:center; gap:.5rem; background:#fff; color:#111; border-radius:2rem; padding:.2rem .5rem; font-size:.8rem; }
        .hs-ctl button { width:32px; height:32px; border:0; border-radius:50%; background:transparent; color:#111; font-size:1.2rem; }
        .hs-ctl .play { background:#fff; }
        @media (max-width:767px) { .hs-art { display:none; } }
      `}</style>

      {slides.map((s, n) => (
        <div key={s.title} className={`hs-item ${n === i ? "on" : ""}`}
          style={{ background: `radial-gradient(circle at 75% 50%, ${s.glow}55, transparent 55%), url(/slide${n + 1}.jpg) center/cover, #0b1020` }}>
          <div>
            <div className="hs-label">{s.label}</div>
            <h2>{s.title} <em>{s.accent}</em></h2>
            <p>{s.sub}</p>
   <WhatsAppButton label="Get a quote" message={`Assalam o Alaikum, I want a quote: ${s.title}`} />          </div>
          <div className="hs-art"><Art type={s.art} /></div>
        </div>
      ))}

      <div className="hs-ctl">
        <div className="hs-pill">
          <button type="button" aria-label="Previous slide" onClick={() => go(i - 1)}>‹</button>
          {i + 1}/{slides.length}
          <button type="button" aria-label="Next slide" onClick={() => go(i + 1)}>›</button>
        </div>
        <button type="button" className="play" aria-label={play ? "Pause" : "Play"} onClick={() => setPlay(!play)}>{play ? "❚❚" : "▶"}</button>
      </div>
    </section>
  );
}