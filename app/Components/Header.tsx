"use client";

// components/Header.tsx  (Next.js App Router + Bootstrap 5 + TypeScript)
// Use in app/layout.tsx:  <body><Header />{children}</body>

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, FormEvent } from "react";

import logo from '../images/logo/companyLogo.png'
import Image from "next/image";
type SubLink = { label: string; href: string };
type CategoryItem = { label: string; icon: string; href: string; children?: SubLink[] };
type NavLink = { label: string; href: string };

const SITE = { name: "META", accent: "POWER", phone: "0303-9588104", whatsapp: "923039588104" };

const announcement =
  "🚚 Fast delivery across Pakistan   •   ☀️ Premium solar inverters, lithium batteries & electrical equipment   •   🕘 Mon–Sat 9:00 AM – 5:00 PM";

const trending = ["inverter", "lithium battery", "breaker", "solar panel", "voltage protector", "cable"];

const categories: CategoryItem[] = [
  {
    label: "Solar Inverters", icon: "🔌", href: "/collections/solar-inverters",
    children: [
      { label: "Hybrid", href: "/collections/hybrid" },
      { label: "Off Grid", href: "/collections/off-grid" },
      { label: "On Grid", href: "/collections/on-grid" },
    ],
  },
  { label: "Lithium Batteries", icon: "🔋", href: "/collections/lithium-batteries" },
  {
    label: "Circuit Breakers", icon: "⚡", href: "/collections/breakers",
    children: [
      { label: "AC Breakers", href: "/collections/ac-breakers" },
      { label: "DC Breakers", href: "/collections/dc-breakers" },
    ],
  },
  { label: "Solar Panels", icon: "☀️", href: "/collections/solar-panels" },
  {
    label: "Electrical Tools", icon: "🛠️", href: "/collections/tools",
    children: [
      { label: "Drills", href: "/collections/drills" },
      { label: "Pliers", href: "/collections/pliers" },
      { label: "Testers", href: "/collections/testers" },
    ],
  },
  { label: "Voltage Protectors", icon: "🛡️", href: "/collections/voltage-protectors" },
  { label: "Solar Structure", icon: "🏗️", href: "/collections/solar-structure" },
  { label: "Accessories", icon: "🔗", href: "/collections/accessories" },
  {
    label: "Shop by Brand", icon: "🏷️", href: "/collections/brands",
    children: ["Growatt", "Solis", "Deye", "Luminous", "Huawei", "Inverex", "Longi", "Trina Solar"].map((b) => ({
      label: b, href: `/collections/${b.toLowerCase().replace(" ", "-")}`,
    })),
  },
];

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Special Discounts", href: "/collections/special-discounts" },
  { label: "Hot Deals", href: "/collections/hot-deals" },
  { label: "Solar Inverters", href: "/collections/solar-inverters" },
  { label: "Track Order", href: "/track-order" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [drawer, setDrawer] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [suggest, setSuggest] = useState(false);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const cartCount = 0; // connect to your cart state later

  // Close menus on route change
  useEffect(() => {
    setDrawer(false);
    setCatOpen(false);
  }, [pathname]);

  // Lock body scroll + close on Escape while the drawer is open
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setDrawer(false), setCatOpen(false));
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [drawer]);

  const onSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (query.trim()) router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const renderSearch = (withSuggest: boolean) => (
    <form className="mp-search w-100" onSubmit={onSearch} role="search">
      <div className="input-group">
        <input
          type="search" className="form-control" placeholder="Search inverters, batteries, breakers…"
          aria-label="Search the store" value={query} onChange={(e) => setQuery(e.target.value)}
          onFocus={() => withSuggest && setSuggest(true)}
          onBlur={() => setTimeout(() => setSuggest(false), 150)}
        />
        <button className="btn btn-primary px-4" type="submit">Search</button>
      </div>
      {withSuggest && suggest && (
        <div className="mp-suggest">
          <div className="fw-semibold small mb-2">Trending now</div>
          <div className="d-flex flex-wrap gap-2">
            {trending.map((t) => (
              <Link key={t} href={`/search?q=${encodeURIComponent(t)}`} className="badge rounded-pill text-bg-light border text-decoration-none">
                {t}
              </Link>
            ))}
          </div>
        </div>
      )}
    </form>
  );

  return (
    <>
      <style>{`
        .mp-top { background:#0a2a6b; color:#fff; font-size:.78rem; overflow:hidden; white-space:nowrap; }
        .mp-top span { display:inline-block; padding-left:100%; animation:mp-marquee 40s linear infinite; }
        @keyframes mp-marquee { to { transform:translateX(-100%); } }
        @media (prefers-reduced-motion:reduce) { .mp-top span { animation:none; padding-left:1rem; } }
        .mp-sticky { position:sticky; top:0; z-index:1030; background:#fff; box-shadow:0 1px 8px rgba(10,42,107,.08); }
        .mp-logo { font-weight:800; font-size:1.55rem; letter-spacing:.5px; color:#0a2a6b; text-decoration:none; white-space:nowrap; }
        .mp-logo b { color:#f5a800; }
        .mp-search { position:relative; }
        .mp-suggest { position:absolute; top:100%; left:0; right:0; z-index:1050; background:#fff; margin-top:6px;
          border:1px solid #dee2e6; border-radius:.6rem; box-shadow:0 10px 28px rgba(0,0,0,.12); padding:.85rem; }
        .mp-nav { background:#0f3d91; position:relative; }
        .mp-link { color:#fff; text-decoration:none; padding:.8rem 1rem; display:inline-block; font-weight:500; border-bottom:3px solid transparent; }
        .mp-link:hover { background:rgba(255,255,255,.1); color:#fff; }
        .mp-link.active { border-bottom-color:#f5a800; }
        .mp-catbtn { background:#f5a800; color:#0a2a6b; font-weight:700; padding:.8rem 1.4rem; border:0; }
        .mp-mega { position:absolute; top:100%; left:0; width:280px; background:#fff; z-index:1040;
          border-radius:0 0 .6rem .6rem; box-shadow:0 12px 30px rgba(0,0,0,.2); }
        .mp-mega li { position:relative; }
        .mp-mega li > a { display:flex; justify-content:space-between; align-items:center; color:#212529; padding:.6rem 1rem; text-decoration:none; }
        .mp-mega li:hover > a { background:#eef3fb; color:#0f3d91; }
        .mp-sub { display:none; position:absolute; top:0; left:100%; min-width:210px; background:#fff;
          box-shadow:0 12px 30px rgba(0,0,0,.2); border-radius:.6rem; padding:.4rem 0; }
        .mp-mega li:hover > .mp-sub { display:block; }
        .mp-sub a { display:block; padding:.55rem 1rem; color:#212529; text-decoration:none; }
        .mp-sub a:hover { background:#eef3fb; color:#0f3d91; }
        .mp-drawer { position:fixed; inset:0 auto 0 0; width:310px; max-width:88%; background:#fff; z-index:1100;
          transform:translateX(-100%); transition:transform .25s; overflow-y:auto; }
        .mp-drawer.open { transform:none; }
        .mp-backdrop { position:fixed; inset:0; background:rgba(0,0,0,.5); z-index:1090; }
        .mp-cartbadge { position:absolute; top:-7px; right:-9px; font-size:.65rem; }
      `}</style>

      <div className="mp-top py-1"><span>{announcement}</span></div>

      <div className="mp-sticky">
        {/* ===== Main row ===== */}
        <header className="border-bottom">
          <div className="container py-2 py-lg-3">
            <div className="d-flex align-items-center gap-2 gap-lg-4">
              <button type="button" className="btn btn-outline-primary d-lg-none" aria-label="Open menu" onClick={() => setDrawer(true)}>
                ☰
              </button>

              <Link href="/" className="mp-logo">

<Image src={logo} alt="Logo" width={250} />
              {/* ☀️ {SITE.name} <b>{SITE.accent}</b> */}
              </Link>

              <div className="flex-grow-1 d-none d-lg-block">{renderSearch(true)}</div>

              <div className="ms-auto d-flex align-items-center gap-3">
                <a href={`tel:${SITE.phone}`} className="d-none d-xl-block text-decoration-none text-end lh-sm">
                  <small className="text-muted d-block">Call us</small>
                  <span className="fw-bold">{SITE.phone}</span>
                </a>
                {/* <Link href="/login" className="btn btn-outline-primary d-none d-md-inline-block">Sign In</Link>
                <Link href="/cart" className="btn btn-warning position-relative fw-semibold" aria-label={`Cart, ${cartCount} items`}>
                  🛒 <span className="d-none d-sm-inline">Cart</span>
                  <span className="badge rounded-pill bg-danger mp-cartbadge">{cartCount}</span>
                </Link> */}
              </div>
            </div>

            <div className="d-lg-none mt-2">{renderSearch(false)}</div>
          </div>
        </header>

        {/* ===== Desktop nav ===== */}
        <nav className="mp-nav d-none d-lg-block" aria-label="Main">
          <div className="container d-flex align-items-center">
            <div onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}>
              <button type="button" className="mp-catbtn" aria-expanded={catOpen} onClick={() => setCatOpen((v) => !v)}>
                ☰ All Categories
              </button>
              {catOpen && (
                <ul className="mp-mega list-unstyled m-0 py-2">
                  {categories.map((c) => (
                    <li key={c.label}>
                      <Link href={c.href}>
                        <span>{c.icon} {c.label}</span>
                        {c.children && <span aria-hidden>›</span>}
                      </Link>
                      {c.children && (
                        <div className="mp-sub">
                          {c.children.map((s) => <Link key={s.label} href={s.href}>{s.label}</Link>)}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {navLinks.map((l) => (
              <Link key={l.label} href={l.href} className={`mp-link ${isActive(l.href) ? "active" : ""}`}>{l.label}</Link>
            ))}

            <a href={`https://api.whatsapp.com/send?phone=${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="mp-link ms-auto">
              💬 WhatsApp Help
            </a>
          </div>
        </nav>
      </div>

      {/* ===== Mobile drawer ===== */}
      {drawer && <div className="mp-backdrop" onClick={() => setDrawer(false)} />}
      <aside className={`mp-drawer ${drawer ? "open" : ""}`} aria-hidden={!drawer}>
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
          <Link href="/" className="mp-logo fs-5">☀️ {SITE.name} <b>{SITE.accent}</b></Link>
          <button type="button" className="btn-close" aria-label="Close menu" onClick={() => setDrawer(false)} />
        </div>

        {/* <div className="p-3 d-flex gap-2">
          <Link href="/login" className="btn btn-primary btn-sm flex-fill">Sign In</Link>
          <Link href="/register" className="btn btn-outline-primary btn-sm flex-fill">Create Account</Link>
        </div> */}

        <div className="px-3 pb-1 small fw-bold text-muted">Shop by category</div>
        <ul className="list-unstyled m-0">
          {categories.map((c) => (
            <li key={c.label} className="border-bottom">
              <div className="d-flex align-items-center">
                <Link href={c.href} className="flex-grow-1 p-3 text-dark text-decoration-none">{c.icon} {c.label}</Link>
                {c.children && (
                  <button type="button" className="btn btn-link text-dark fs-5" aria-label={`Toggle ${c.label}`}
                    onClick={() => setExpanded(expanded === c.label ? null : c.label)}>
                    {expanded === c.label ? "−" : "+"}
                  </button>
                )}
              </div>
              {c.children && expanded === c.label && (
                <div className="bg-light">
                  {c.children.map((s) => (
                    <Link key={s.label} href={s.href} className="d-block py-2 ps-5 text-dark text-decoration-none">{s.label}</Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        <ul className="list-unstyled m-0 mt-2">
          {navLinks.map((l) => (
            <li key={l.label}><Link href={l.href} className="d-block p-3 fw-semibold text-primary text-decoration-none">{l.label}</Link></li>
          ))}
          <li>
            <a href={`https://api.whatsapp.com/send?phone=${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer"
              className="d-block p-3 fw-semibold text-success text-decoration-none">💬 WhatsApp Help</a>
          </li>
        </ul>
      </aside>
    </>
  );
}