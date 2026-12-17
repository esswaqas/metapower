"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Art, { ArtType } from "./Art";
 
import WhatsAppButton from './whatsappbutton';

 
 

 

export type Product = { name: string; brand: string; badge?: string; price: number; old?: number; art: ArtType; image?: string };
const fmt = (n: number) => "Rs. " + n.toLocaleString("en-PK");

export default function ProductRow({ title, text, href, products }: { title: string; text: string; href: string; products: Product[] }) {
  const row = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState({ w: 100, x: 0 });

  const update = useCallback(() => {
    const el = row.current;
    if (!el) return;
    const w = (el.clientWidth / el.scrollWidth) * 100;
    setBar({ w, x: (el.scrollLeft / el.scrollWidth) * 100 });
  }, []);
  useEffect(() => { update(); window.addEventListener("resize", update); return () => window.removeEventListener("resize", update); }, [update]);

  return (
    <section className="pr">
      <style>{`
        .pr { margin-bottom:3.5rem; }
        .pr-head { display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:1.25rem; }
        .pr-head h2 { font-size:2rem; font-weight:800; margin:0; }
        .pr-head p { margin:.2rem 0 0; color:#555; }
        .pr-head a { font-weight:600; color:#14532d; }
        .pr-row { display:flex; gap:16px; overflow-x:auto; scroll-snap-type:x mandatory; padding:4px 2px 18px; scrollbar-width:none; }
        .pr-row::-webkit-scrollbar { display:none; }
        .pr-card { flex:0 0 calc((100% - 16px) / 2); scroll-snap-align:start; position:relative; display:flex; flex-direction:column; background:#fff;
          border:1px solid #e6e8ee; border-radius:10px; padding:14px; transition:transform .3s, box-shadow .3s, border-color .3s; }
        @media (min-width:768px) { .pr-card { flex-basis:calc((100% - 48px) / 4); } }
        @media (min-width:1200px) { .pr-card { flex-basis:calc((100% - 64px) / 5); } }
        .pr-card:hover { transform:translateY(-6px); border-color:#15803d; box-shadow:0 16px 32px rgba(16,33,63,.16); }
        .pr-badge { position:absolute; top:10px; left:10px; z-index:2; font-size:.68rem; font-weight:600; padding:.2rem .5rem; border-radius:4px; background:#e7f6ec; color:#157f3d; }
        .pr-badge.sale { background:#ef4444; color:#fff; }
        .pr-img { aspect-ratio:1; padding:12%; margin-bottom:.5rem; }
        .pr-img svg, .pr-img img { width:100%; height:100%; object-fit:contain; transition:transform .4s; }
        .pr-card:hover .pr-img svg, .pr-card:hover .pr-img img { transform:scale(1.1); }
        .pr-brand { font-size:.68rem; letter-spacing:.08em; text-transform:uppercase; color:#6b7280; }
        .pr-name { font-size:.95rem; font-weight:600; line-height:1.35; min-height:2.7em; margin:.25rem 0 .6rem; }
        .pr-price { margin-bottom:.9rem; font-weight:600; }
        .pr-price.sale strong { color:#d92d20; }
        .pr-price del { color:#6b7280; font-size:.8rem; font-weight:400; margin-left:.4rem; }
        .pr-card .mp-wa { background:#fff; color:#111; border:1.5px solid #cfd4dc; font-size:.75rem; letter-spacing:.05em; text-transform:uppercase; width:100%; margin-top:auto; padding:.7rem; }
        .pr-card .mp-wa:hover { background:#157f3d; border-color:#157f3d; color:#fff; }
        .pr-track { height:2px; background:#dfe3ea; position:relative; }
        .pr-thumb { position:absolute; top:-1px; height:4px; background:#14532d; border-radius:4px; }
      `}</style>

      <div className="pr-head">
        <div><h2>{title}</h2><p>{text}</p></div>
        <Link href={href}>View all</Link>
      </div>
      <div className="pr-row" ref={row} onScroll={update}>
        {products.map((p) => (
          <article key={p.name} className="pr-card">
            {p.old ? <span className="pr-badge sale">-{Math.round((1 - p.price / p.old) * 100)}%</span>
              : p.badge && <span className="pr-badge">{p.badge}</span>}
            <div className="pr-img">{p.image ? <img src={p.image} alt={p.name} /> : <Art type={p.art} label={p.name} />}</div>
            <div className="pr-brand">{p.brand}</div>
            <h3 className="pr-name">{p.name}</h3>
            <div className={`pr-price ${p.old ? "sale" : ""}`}>
              <strong>{fmt(p.price)}</strong>{p.old && <del>{fmt(p.old)}</del>}
            </div>
            <WhatsAppButton label="Order on WhatsApp"
              message={`Assalam o Alaikum, I want to order: ${p.name} (${fmt(p.price)}). Is it available?`} />
          </article>
        ))}
      </div>
      <div className="pr-track"><div className="pr-thumb" style={{ width: `${bar.w}%`, left: `${bar.x}%` }} /></div>
    </section>
  );
}