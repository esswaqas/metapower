 "use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Art, { ArtType } from '../../Components/Art'
 
 import { waLink } from "../../../lib/whatsapp";

 
 

// Optional photos: public/slide1.jpg, slide2.jpg, slide3.jpg (house with solar panels, etc.)
const slides: { a: string; b: string; text: string; href: string }[] = [
  { a: "POWER YOUR HOME.", b: "POWER YOUR FUTURE.", text: "Reliable solar and electrical solutions at great prices", href: "/collections/solar-inverters" },
  { a: "NEVER LOSE POWER.", b: "LITHIUM BACKUP.", text: "LiFePO4 batteries that outlast load shedding", href: "/collections/lithium-batteries" },
  { a: "GO SOLAR.", b: "SAVE EVERY MONTH.", text: "Mono solar panels at the best prices in Pakistan", href: "/collections/solar-panels" },
];

export default function Slider() {
  const [i, setI] = useState(0);
  const go = (n: number) => setI((n + slides.length) % slides.length);
  useEffect(() => {
    const t = setTimeout(() => setI((i + 1) % slides.length), 5000);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <section className="hl" aria-roledescription="carousel">
      <style>{`
        .hl { position:relative; display:grid; overflow:hidden; border-radius:12px; min-height:100%; background:#eaf5ec; }
        .hl-item { grid-area:1/1; display:flex; align-items:center; justify-content:flex-start; gap:1rem; padding:2rem clamp(1.2rem,4vw,3rem); min-height:340px;
          opacity:0; visibility:hidden; transition:opacity .7s, visibility .7s; }
        .hl-item.on { opacity:1; visibility:visible; }
        .hl h2 { font-size:clamp(1.5rem,3vw,2.4rem); font-weight:800; line-height:1.1; color:#14301c; }
        .hl h2 span { display:block; color:#15803d; }
        .hl p { font-size:1.05rem; margin:1rem 0 1.4rem; max-width:20rem; color:#26382b; }
        .hl-btn { display:inline-block; background:#15803d; color:#fff; font-weight:700; padding:.7rem 1.6rem; border-radius:2rem; text-decoration:none; transition:transform .25s, background .25s; }
        .hl-btn:hover { background:#0f5b2a; color:#fff; transform:translateX(4px); }
        .hl-art { width:min(300px,42%); aspect-ratio:1; padding:1.5rem; background:#ffffffcc; border-radius:50%; flex-shrink:0; }
        .hl-dots { position:absolute; bottom:12px; left:0; right:0; display:flex; justify-content:center; gap:6px; }
        .hl-dots button { width:9px; height:9px; padding:0; border:0; border-radius:9px; background:#15803d55; transition:width .3s; }
        .hl-dots button.on { width:26px; background:#15803d; }
        .hl-arrow { position:absolute; top:50%; translate:0 -50%; width:34px; height:34px; border:0; border-radius:50%; background:#fff; color:#14301c; font-size:1.3rem; line-height:1; box-shadow:0 2px 8px #0003; }
        @media (max-width:575px) { .hl-art { display:none; } }
      `}</style>
      {slides.map((s, n) => (
        <div key={s.a} className={`hl-item ${n === i ? "on" : ""}`} style={{ background: `linear-gradient(90deg, #ffffffe6 30%, #ffffff00 75%), url(/slide${n + 1}.jpg) center/cover no-repeat, linear-gradient(135deg,#d7eedd,#eaf5ec)` }}>
          <div>
            <h2>{s.a}<span>{s.b}</span></h2>
            <p>{s.text}</p>
            <a className="hl-btn" href={waLink(`Assalam o Alaikum, I want details: ${s.a} ${s.b}`)} target="_blank" rel="noopener noreferrer">Shop Now →</a>
          </div>
        </div>
      ))}
      <button type="button" className="hl-arrow" style={{ left: 8 }} aria-label="Previous slide" onClick={() => go(i - 1)}>‹</button>
      <button type="button" className="hl-arrow" style={{ right: 8 }} aria-label="Next slide" onClick={() => go(i + 1)}>›</button>
      <div className="hl-dots">{slides.map((s, n) => <button type="button" key={s.a} aria-label={`Slide ${n + 1}`} className={n === i ? "on" : ""} onClick={() => go(n)} />)}</div>
    </section>
  );
}