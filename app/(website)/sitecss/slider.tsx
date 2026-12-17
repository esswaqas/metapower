 "use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Art, { ArtType } from '../../Components/Art'
import WhatsAppButton from '../../Components/whatsappbutton'

// Optional wide photos: public/slide1.jpg, slide2.jpg, slide3.jpg
const slides: { title: string; text: string; art: ArtType; href: string; color: string }[] = [
  { title: "Solar inverters that cut your electricity bill", text: "Hybrid, on-grid and off-grid models for homes and businesses.",
    art: "inverter", href: "/collections/solar-inverters", color: "#10213f" },
  { title: "Lithium batteries for load shedding", text: "LiFePO4 backup that keeps your lights and fans running.",
    art: "battery", href: "/collections/lithium-batteries", color: "#0d4a3a" },
  { title: "Solar panels, delivered across Pakistan", text: "Ask us which size suits your roof and budget.",
    art: "panel", href: "/collections/solar-panels", color: "#123f8c" },
];

export default function Slider() {
  const [i, setI] = useState(0);
  const startX = useRef(0);
  const go = (n: number) => setI((n + slides.length) % slides.length);

  // Moves every 5 seconds; the timer restarts after each change
  useEffect(() => {
    const t = setTimeout(() => setI((i + 1) % slides.length), 5000);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <section className="sl" aria-roledescription="carousel"
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(d) > 50) go(d < 0 ? i + 1 : i - 1);
      }}>
      <style>{`
        .sl { position:relative; display:grid; overflow:hidden; border-radius:20px; margin-bottom:3rem; color:#fff; }
        .sl-item { grid-area:1/1; display:flex; align-items:center; justify-content:space-between; gap:2rem; min-height:440px;
          padding:3rem clamp(3.5rem,7vw,6rem); opacity:0; visibility:hidden; transition:opacity .8s, visibility .8s; }
        .sl-item.on { opacity:1; visibility:visible; }
        .sl-copy { max-width:520px; transform:translateY(24px); transition:transform .8s; }
        .sl-item.on .sl-copy { transform:none; }
        .sl-copy h2 { font-size:clamp(1.7rem,4vw,3.1rem); font-weight:800; line-height:1.15; }
        .sl-copy p { font-size:1.1rem; opacity:.85; margin:1rem 0 1.5rem; }
        .sl .mp-wa { display:inline-flex; align-items:center; gap:8px; background:#157f3d; color:#fff; padding:.6rem 1.2rem; border-radius:8px; text-decoration:none; font-weight:600; }
        .sl-art { width:310px; height:310px; flex-shrink:0; padding:28px; background:#fff; border-radius:50%; }
        .sl-arrow { position:absolute; top:50%; translate:0 -50%; width:42px; height:42px; border:0; border-radius:50%; background:#fff; color:#10213f; font-size:26px; line-height:1; }
        .sl-dots { position:absolute; bottom:18px; left:0; right:0; display:flex; justify-content:center; gap:8px; }
        .sl-dots button { width:28px; height:6px; padding:0; border:0; border-radius:6px; overflow:hidden; background:rgba(255,255,255,.35); }
        .sl-dots button.on { width:56px; }
        .sl-dots button.on::after { content:""; display:block; height:100%; background:#ffb400; animation:sl-fill 5s linear forwards; }
        @keyframes sl-fill { from { width:0; } to { width:100%; } }
        @media (max-width:767px) { .sl-art { display:none; } }
      `}</style>

      {slides.map((s, n) => (
        <div key={s.title} className={`sl-item ${n === i ? "on" : ""}`}
          style={{ background: `linear-gradient(90deg, ${s.color} 35%, ${s.color}66), url(/slide${n + 1}.jpg) center/cover, ${s.color}` }}>
          <div className="sl-copy">
            <h2>{s.title}</h2>
            <p>{s.text}</p>
            <div className="d-flex flex-wrap gap-2">
              <WhatsAppButton label="Get a quote" message={`Assalam o Alaikum, I want a quote: ${s.title}`} />
              <Link href={s.href} className="btn btn-light fw-semibold">View products</Link>
            </div>
          </div>
          <div className="sl-art"><Art type={s.art} /></div>
        </div>
      ))}

      <button type="button" className="sl-arrow" style={{ left: 10 }} aria-label="Previous slide" onClick={() => go(i - 1)}>‹</button>
      <button type="button" className="sl-arrow" style={{ right: 10 }} aria-label="Next slide" onClick={() => go(i + 1)}>›</button>
      <div className="sl-dots">
        {slides.map((s, n) => (
          <button type="button" key={s.title} aria-label={`Slide ${n + 1}`} className={n === i ? "on" : ""} onClick={() => go(n)} />
        ))}
      </div>
    </section>
  );
}