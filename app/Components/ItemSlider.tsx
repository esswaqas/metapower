"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Art, { ArtType } from "./Art";

export default function ItemSlider({ Item }: { Item: [string, ArtType, string][] }) {
  const row = useRef<HTMLDivElement>(null);
  const [can, setCan] = useState({ left: false, right: false });

  // Show an arrow only when there is more to see on that side
  const check = useCallback(() => {
    const el = row.current;
    if (!el) return;
    setCan({ left: el.scrollLeft > 2, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 2 });
  }, []);

  useEffect(() => {
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [check, Item.length]);

  const move = (dir: number) =>
    row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <div className="cs">
      <style>{`
        .cs { position:relative; }
        .cs-row { display:flex; gap:16px; overflow-x:auto; scroll-snap-type:x mandatory; padding:8px 0 14px; scrollbar-width:thin; }
        .cs-item { flex:0 0 calc((100% - 16px) / 2); scroll-snap-align:start; text-align:center; font-size:.85rem; font-weight:600; color:#10213f; text-decoration:none; }
        .cs-item span { display:block; aspect-ratio:1; padding:18%; margin-bottom:8px; background:#fff; border:1px solid #e6e8ee; border-radius:50%; transition:border-color .2s; }
        .cs-item:hover span { border-color:#ffb400; }
        @media (min-width:576px) { .cs-item { flex-basis:calc((100% - 48px) / 4); } }
        @media (min-width:992px) { .cs-item { flex-basis:calc((100% - 112px) / 8); } }
        .cs-arrow { position:absolute; top:40%; translate:0 -50%; z-index:2; width:40px; height:40px; border:0; border-radius:50%;
          background:#10213f; color:#fff; font-size:24px; line-height:1; box-shadow:0 4px 12px rgba(0,0,0,.25); }
          .cs-row { display:flex; gap:16px; overflow-x:auto; scroll-snap-type:x mandatory; padding:8px 0; scrollbar-width:none; }
.cs-row::-webkit-scrollbar { display:none; }
      `}</style>

      <div className="cs-row" ref={row} onScroll={check}>
        {Item.map(([name, art, slug]) => (
          <Link key={slug} href={`/collections/${slug}`} className="cs-item">
            <span><Art type={art} label={name} /></span>{name}
          </Link>
        ))}
      </div>

      {can.left && <button type="button" className="cs-arrow" style={{ left: -8 }} aria-label="Scroll left" onClick={() => move(-1)}>‹</button>}
      {can.right && <button type="button" className="cs-arrow" style={{ right: -8 }} aria-label="Scroll right" onClick={() => move(1)}>›</button>}
    </div>
  );
}