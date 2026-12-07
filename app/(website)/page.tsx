 // app/page.tsx  (Next.js App Router + Bootstrap 5 + TypeScript)
// Requires: components/Art.tsx and components/Header.tsx (Header goes in app/layout.tsx)

import Link from "next/link";
import Art, { ArtType } from "../Components/Art"; // use "../components/Art" if you have no "@" alias

type Category = { name: string; art: ArtType; href: string };
type Product = { name: string; price: number; old: number; art: ArtType; href: string };

const categories: Category[] = [
  { name: "Solar Inverters", art: "inverter", href: "/collections/solar-inverters" },
  { name: "Lithium Batteries", art: "battery", href: "/collections/lithium-batteries" },
  { name: "Circuit Breakers", art: "breaker", href: "/collections/breakers" },
  { name: "Solar Panels", art: "panel", href: "/collections/solar-panels" },
  { name: "Electrical Tools", art: "drill", href: "/collections/tools" },
  { name: "Voltage Protectors", art: "protector", href: "/collections/voltage-protectors" },
  { name: "Solar Structure", art: "structure", href: "/collections/solar-structure" },
  { name: "Accessories", art: "accessories", href: "/collections/accessories" },
];

const specialDiscounts: Product[] = [
  { name: "Hybrid Solar Inverter 5kW", price: 185000, old: 205000, art: "inverter", href: "/products/hybrid-inverter-5kw" },
  { name: "LiFePO4 Battery 48V 100Ah", price: 320000, old: 355000, art: "battery", href: "/products/lifepo4-48v-100ah" },
  { name: "Mono Solar Panel 550W", price: 36500, old: 45600, art: "panel", href: "/products/mono-panel-550w" },
  { name: "Digital Voltage Protector", price: 4900, old: 5600, art: "protector", href: "/products/voltage-protector" },
];

const hotDeals: Product[] = [
  { name: "Cordless Drill Machine 20V", price: 12900, old: 15200, art: "drill", href: "/products/cordless-drill-20v" },
  { name: "DC Circuit Breaker 2P 63A", price: 1850, old: 2100, art: "breaker", href: "/products/dc-breaker-63a" },
  { name: "Solar Cable 6mm (Red/Black)", price: 9800, old: 12250, art: "cable", href: "/products/solar-cable-6mm" },
  { name: "MPPT Charge Controller 60A", price: 14500, old: 16100, art: "controller", href: "/products/mppt-60a" },
];

const features = [
  { icon: "🚚", title: "Fast Delivery", text: "Across Pakistan" },
  { icon: "✅", title: "Quality Products", text: "Trusted & Reliable" },
  { icon: "🎧", title: "Customer Support", text: "We are here to help" },
  { icon: "💳", title: "Secure Payment", text: "Multiple Options" },
];

const brands = ["Growatt", "Solis", "Deye", "Luminous", "Huawei", "Inverex", "Longi", "Trina Solar"];

const fmt = (n: number) => "Rs. " + n.toLocaleString("en-PK");
const pct = (p: Product) => Math.round(((p.old - p.price) / p.old) * 100);

function ProductCard({ p }: { p: Product }) {
  return (
    <div className="card h-100 border-0 shadow-sm mp-product">
      <span className="badge bg-danger mp-off">-{pct(p)}%</span>
      <Link href={p.href} className="mp-thumb" aria-label={p.name}>
        <Art type={p.art} label={p.name} />
      </Link>
      <div className="card-body pt-0 d-flex flex-column">
        <h6 className="card-title small fw-semibold">
          <Link href={p.href} className="text-dark text-decoration-none">{p.name}</Link>
        </h6>
        <div className="mt-auto">
          <span className="fw-bold text-primary d-block">{fmt(p.price)}</span>
          <small className="text-muted text-decoration-line-through">{fmt(p.old)}</small>
          <button type="button" className="btn btn-sm btn-primary w-100 mt-2">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

function ProductSection({ title, href, products }: { title: string; href: string; products: Product[] }) {
  return (
    <div className="col-12 col-lg-6">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4 fw-bold mb-0">{title}</h2>
        <Link href={href} className="small fw-semibold text-primary text-decoration-none">View All →</Link>
      </div>
      <div className="row g-3">
        {products.map((p) => (
          <div key={p.name} className="col-6 col-md-3 col-lg-6 col-xl-3">
            <ProductCard p={p} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <style>{`
        .mp-hero { background:linear-gradient(100deg,#0a2a6b 0%,#0f3d91 55%,#2a6fd0 100%); color:#fff; border-radius:1rem; overflow:hidden; position:relative; }
        .mp-hero h1 { font-weight:800; font-size:clamp(1.9rem,4.2vw,3.1rem); line-height:1.1; }
        .mp-hero .accent { color:#ffc815; }
        .mp-sun { position:absolute; top:-60px; right:-60px; width:220px; height:220px; border-radius:50%;
          background:radial-gradient(circle,#fff6c2 0%,#ffd84d 45%,rgba(255,200,21,0) 70%); }
        .mp-hero-art { max-width:420px; margin-inline:auto; position:relative; }
        .mp-cat { background:#eef3fb; border-radius:.9rem; transition:transform .2s, box-shadow .2s; }
        .mp-cat:hover { transform:translateY(-4px); box-shadow:0 8px 20px rgba(15,61,145,.15); }
        .mp-cat .mp-ico { height:84px; }
        .mp-offer { background:linear-gradient(90deg,#0b2f78,#0f4aa8 55%,#1f9d55); border-radius:1rem; color:#fff; }
        .mp-circle { width:118px; height:118px; border-radius:50%; background:#ffc815; color:#0b2f78; flex-shrink:0;
          display:flex; flex-direction:column; align-items:center; justify-content:center; font-weight:800; line-height:1; text-align:center; }
        .mp-circle .big { font-size:2.2rem; }
        .mp-product { position:relative; border-radius:.9rem; background:#f4f7fc; }
        .mp-thumb { display:block; aspect-ratio:1/1; padding:.9rem; }
        .mp-off { position:absolute; top:8px; right:8px; z-index:2; }
        .mp-features { background:#eef3fb; border-radius:.9rem; }
        .mp-brand { font-weight:800; font-size:1.15rem; color:#2a3a55; opacity:.75; }
      `}</style>

      <main className="container py-3 py-lg-4">
        {/* HERO */}
        <section className="mp-hero p-4 p-md-5 mb-4">
          <div className="mp-sun" aria-hidden />
          <div className="row align-items-center g-4 position-relative">
            <div className="col-12 col-md-6">
              <h1>Switch to Solar.<br />Save More <span className="accent">Energy.</span></h1>
              <p className="my-3 opacity-75">Premium solar inverters, lithium batteries and electrical equipment.</p>
              <Link href="/collections/all" className="btn btn-warning fw-bold px-4">Shop Now →</Link>
            </div>
            <div className="col-12 col-md-6">
              <div className="mp-hero-art d-flex gap-3 justify-content-center">
                <div style={{ width: "42%" }}><Art type="panel" label="Solar panel" /></div>
                <div style={{ width: "30%" }}><Art type="inverter" label="Inverter" /></div>
                <div style={{ width: "30%" }}><Art type="battery" label="Battery" /></div>
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="row g-3 mb-4" aria-label="Categories">
          {categories.map((c) => (
            <div key={c.name} className="col-6 col-sm-4 col-md-3 col-lg">
              <Link href={c.href} className="mp-cat d-block text-center p-3 text-dark text-decoration-none h-100">
                <div className="mp-ico mb-2"><Art type={c.art} label={c.name} /></div>
                <small className="fw-semibold">{c.name}</small>
              </Link>
            </div>
          ))}
        </section>

        {/* OFFER BANNER */}
        <section className="mp-offer p-4 mb-4">
          <div className="row align-items-center g-3">
            <div className="col-12 col-md-5">
              <span className="badge bg-warning text-dark mb-2">LIMITED TIME OFFER</span>
              <h2 className="fw-bold">Special Discounts</h2>
              <p className="small opacity-75 mb-3">Save more on selected solar products.</p>
              <Link href="/collections/special-discounts" className="btn btn-warning btn-sm fw-bold">Explore Offers →</Link>
            </div>
            <div className="col-6 col-md-3"><div style={{ maxWidth: 170, marginInline: "auto" }}><Art type="panel" label="Solar panel" /></div></div>
            <div className="col-6 col-md-4 d-flex align-items-center justify-content-center gap-3">
              <div className="mp-circle"><small>UP TO</small><span className="big">25%</span><small>OFF</small></div>
              <div className="d-none d-xl-block fw-bold">Clean Energy<br />Brighter Future</div>
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section className="row g-4 mb-4">
          <ProductSection title="Special Discounts" href="/collections/special-discounts" products={specialDiscounts} />
          <ProductSection title="Hot Deals" href="/collections/hot-deals" products={hotDeals} />
        </section>

        {/* FEATURES */}
        <section className="mp-features p-3 mb-4">
          <div className="row g-3">
            {features.map((f) => (
              <div key={f.title} className="col-6 col-md-3 d-flex align-items-center justify-content-center justify-content-md-start gap-2">
                <span className="fs-2" aria-hidden>{f.icon}</span>
                <div>
                  <div className="fw-bold small">{f.title}</div>
                  <div className="text-muted small">{f.text}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BRANDS */}
        <section className="d-flex flex-wrap justify-content-center justify-content-lg-between gap-4 py-3" aria-label="Brands">
          {brands.map((b) => <span key={b} className="mp-brand">{b}</span>)}
        </section>
      </main>
    </>
  );
}