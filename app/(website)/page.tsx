import Link from "next/link";
import Art, { ArtType } from '../Components/Art'
import ItemSlider from '../Components/ItemSlider'
import WhatsAppButton from '../Components/whatsappbutton';
import Slider from '../(website)/sitecss/slider'
import '../(website)/sitecss/theme.css'
type Product = { name: string; price: number; old: number; art: ArtType; image?: string };

// Add image: "/products/name.jpg" (file goes in public/products) to show a real photo.
const special: Product[] = [
  { name: "Hybrid Solar Inverter 5kW", price: 185000, old: 205000, art: "inverter" },
  { name: "LiFePO4 Battery 48V 100Ah", price: 320000, old: 355000, art: "battery" },
  { name: "Mono Solar Panel 550W", price: 36500, old: 45600, art: "panel" },
  { name: "Digital Voltage Protector", price: 4900, old: 5600, art: "protector" },
];
const hot: Product[] = [
  { name: "Cordless Drill Machine 20V", price: 12900, old: 15200, art: "drill" },
  { name: "DC Circuit Breaker 2P 63A", price: 1850, old: 2100, art: "breaker" },
  { name: "Solar Cable 6mm (Red/Black)", price: 9800, old: 12250, art: "cable" },
  { name: "MPPT Charge Controller 60A", price: 14500, old: 16100, art: "controller" },
];

const categories: [string, ArtType, string][] = [
  ["Solar Inverters", "inverter", "solar-inverters"], ["Lithium Batteries", "battery", "lithium-batteries"],
  ["Circuit Breakers", "breaker", "breakers"], ["Solar Panels", "panel", "solar-panels"],
  ["Electrical Tools", "drill", "tools"], ["Voltage Protectors", "protector", "voltage-protectors"],
  ["Solar Structure", "structure", "solar-structure"], ["Accessories", "accessories", "accessories"],
];
const brands = ["Growatt", "Solis", "Deye", "Luminous", "Huawei", "Inverex", "Longi", "Trina Solar"];
const fmt = (n: number) => "Rs. " + n.toLocaleString("en-PK");

function Section({ title, slug, products }: { title: string; slug: string; products: Product[] }) {
  return (
    <section className="mb-5">
      <div className="mp-head">
        <h2>{title}</h2>
        <Link href={`/collections/${slug}`}>View all</Link>
      </div>
      <div className="row g-3">
        {products.map((p) => (
          <div key={p.name} className="col-6 col-lg-3">
            <article className="mp-card">
              <div className="mp-photo">
                <span className="mp-off">{Math.round((1 - p.price / p.old) * 100)}% off</span>
                {p.image ? <img src={p.image} alt={p.name} /> : <Art type={p.art} label={p.name} />}
              </div>
              <h3>{p.name}</h3>
              <div className="mt-auto">
                <strong>{fmt(p.price)}</strong> <del>{fmt(p.old)}</del>
                <WhatsAppButton className="w-100 mt-2" label="WhatsApp"
                  message={`Assalam o Alaikum, I want to order: ${p.name} (${fmt(p.price)}). Is it available?`} />
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="container py-3 py-lg-4">
      <Slider />

      <section className="mb-5">
        <div className="mp-head"><h2>Shop by category</h2></div>
          <ItemSlider Item={categories} />

        {/* <div className="row row-cols-2 row-cols-sm-4 row-cols-lg-8 g-3">
          {categories.map(([name, art, slug]) => (
            <div key={slug} className="col">
              <Link href={`/collections/${slug}`} className="mp-cat">
                <span><Art type={art} label={name} /></span>{name}
              </Link>
            </div>
          ))}
        </div> */}
      </section>

      <Section title="Special discounts" slug="special-discounts" products={special} />
      <Section title="Hot deals" slug="hot-deals" products={hot} />

      <section className="mp-brands" aria-label="Brands">
        {brands.map((b) => <span key={b}>{b}</span>)}
      </section>

      <WhatsAppButton className="mp-float" label="Chat" message="Assalam o Alaikum, I need help choosing a product." />
    </main>
  );
}