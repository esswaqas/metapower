import Link from "next/link";
import Art, { ArtType } from '../Components/Art'
import ItemSlider from '../Components/ItemSlider'
import WhatsAppButton from '../Components/whatsappbutton';
import Slider from '../(website)/sitecss/slider'
import '../(website)/sitecss/theme.css'
 import ProductRow, { Product } from "../Components/ProductRow";
 
  

// Add image: "/products/name.jpg" (file in public/products) to show a real photo.
const special: Product[] = [
  { name: "Inverex Hybrid Solar Inverter 6KW", brand: "Inverex", price: 185000, old: 220000, art: "inverter" },
  { name: "LiFePO4 Lithium Battery 100Ah", brand: "Deye", price: 320000, old: 365000, art: "battery" },
  { name: "Longi Solar Panel 550W", brand: "Longi", price: 42500, old: 52000, art: "panel" },
  { name: "Digital Voltage Protector", brand: "Inverex", price: 6700, old: 7500, art: "protector" },
];
const best: Product[] = [
  { name: "Mono Solar Panel 550W", brand: "Trina Solar", badge: "Best seller", price: 36500, art: "panel" },
  { name: "Hybrid Solar Inverter 5kW", brand: "Growatt", badge: "Best seller", price: 185000, art: "inverter" },
  { name: "LiFePO4 Battery 48V 100Ah", brand: "Solis", badge: "Best seller", price: 320000, art: "battery" },
  { name: "MPPT Charge Controller 60A", brand: "Luminous", price: 14500, old: 16100, art: "controller" },
  { name: "DC Circuit Breaker 2P 63A", brand: "Huawei", price: 1850, old: 2100, art: "breaker" },
  { name: "Cordless Drill Machine 20V", brand: "Tools", price: 12900, old: 15200, art: "drill" },
];
const categories: [string, ArtType, string][] = [
  ["Solar Inverters", "inverter", "solar-inverters"], ["Lithium Batteries", "battery", "lithium-batteries"],
  ["Solar Panels", "panel", "solar-panels"], ["Circuit Breakers", "breaker", "breakers"],
  ["Voltage Protectors", "protector", "voltage-protectors"], ["Electrical Tools", "drill", "tools"],
  ["Solar Accessories", "cable", "accessories"], ["Solar Structure", "structure", "solar-structure"],
];
const perks = [["Quality Products", "Trusted Brands"], ["Fast Delivery", "Across Pakistan"], ["Secure Payments", "Multiple Options"], ["Expert Support", "Here to Help"]];
const fmt = (n: number) => "Rs. " + n.toLocaleString("en-PK");

export default function Home() {
  return (
    <main className="container py-3">
      <section className="hm-hero">
        <aside className="hm-side">
          {categories.map(([n, art, slug]) => (
            <Link key={slug} href={`/collections/${slug}`}><span><Art type={art} /></span>{n}<i>›</i></Link>
          ))}
        </aside>
        <Slider />
        <div className="hm-offers">
          <div className="hm-offer" style={{ background: "linear-gradient(90deg,#0f5b2ad9 35%,#0f5b2a22), url(/offer-panel.jpg) center/cover no-repeat, #15803d" }}>
            <div><h3>Solar Panels<small>from</small>Rs. 36,500</h3><Link href="/collections/solar-panels">Shop Now →</Link></div>
          </div>
          <div className="hm-offer" style={{ background: "linear-gradient(90deg,#0b3d1fd9 35%,#0b3d1f22), url(/offer-battery.jpg) center/cover no-repeat, #0f5b2a" }}>
            <div><h3>Battery Backup Solutions</h3><Link href="/collections/lithium-batteries">Shop Now →</Link></div>
          </div>
        </div>
      </section>

      <section className="hm-perks">
        {perks.map(([t, s]) => <div key={t}><b>✔</b><div><strong>{t}</strong><small>{s}</small></div></div>)}
      </section>

      <div className="mp-head"><h2>⚡ Special Discounts</h2><Link href="/collections/special-discounts">View All →</Link></div>
      <div className="row g-3 mb-5">
        {special.map((p) => (
          <div key={p.name} className="col-12 col-md-6 col-xl-3">
            <article className="hm-deal">
              <span className="hm-tag">{Math.round((1 - p.price / (p.old ?? p.price)) * 100)}% OFF</span>
              <div className="hm-dimg">{p.image ? <img src={p.image} alt={p.name} /> : <Art type={p.art} label={p.name} />}</div>
              <div className="hm-dbody">
                <h3>{p.name}</h3>
                <strong>{fmt(p.price)}</strong><del>{fmt(p.old!)}</del>
                <WhatsAppButton className="w-100 mt-2" label="Order on WhatsApp" message={`Assalam o Alaikum, I want to order: ${p.name} (${fmt(p.price)}). Is it available?`} />
              </div>
            </article>
          </div>
        ))}
      </div>

      <div className="mp-head"><h2>▦ Shop by Category</h2><Link href="/collections/all">View All →</Link></div>
      <div className="row row-cols-2 row-cols-sm-4 row-cols-lg-8 g-3 mb-5">
        {categories.map(([n, art, slug]) => (
          <div key={slug} className="col"><Link href={`/collections/${slug}`} className="hm-tile"><span><Art type={art} label={n} /></span>{n}</Link></div>
        ))}
      </div>

      <ProductRow title="🏆 Best Sellers" text="Most ordered by our customers." href="/collections/best-sellers" products={best} />
    </main>
  );
}