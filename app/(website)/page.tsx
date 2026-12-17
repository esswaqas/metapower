import Link from "next/link";
import Art, { ArtType } from '../Components/Art'
import ItemSlider from '../Components/ItemSlider'
import WhatsAppButton from '../Components/whatsappbutton';
import Slider from '../(website)/sitecss/slider'
import '../(website)/sitecss/theme.css'
 
 
import ProductRow, { Product } from "../Components/ProductRow";
 

// Add image: "/products/name.jpg" (file in public/products) to show a real photo.
const special: Product[] = [
  { name: "Hybrid Solar Inverter 5kW", brand: "Growatt", price: 185000, old: 205000, art: "inverter" },
  { name: "LiFePO4 Battery 48V 100Ah", brand: "Deye", price: 320000, old: 355000, art: "battery" },
  { name: "Mono Solar Panel 550W", brand: "Longi", price: 36500, old: 45600, art: "panel" },
  { name: "Digital Voltage Protector", brand: "Inverex", price: 4900, old: 5600, art: "protector" },
  { name: "Solar Mounting Structure", brand: "Meta Power", badge: "New", price: 28000, art: "structure" },
  { name: "Cordless Drill Machine 20V", brand: "Tools", price: 12900, old: 15200, art: "drill" },
];
const hot: Product[] = [
  { name: "DC Circuit Breaker 2P 63A", brand: "Solis", price: 1850, old: 2100, art: "breaker" },
  { name: "Solar Cable 6mm (Red/Black)", brand: "Trina Solar", price: 9800, old: 12250, art: "cable" },
  { name: "MPPT Charge Controller 60A", brand: "Luminous", price: 14500, old: 16100, art: "controller" },
  { name: "Solar Accessories Kit", brand: "Meta Power", badge: "Bundle", price: 3500, art: "accessories" },
  { name: "Hybrid Solar Inverter 3kW", brand: "Huawei", badge: "In stock", price: 145000, art: "inverter" },
];

const categories: [string, ArtType, string][] = [
  ["Solar Inverters", "inverter", "solar-inverters"], ["Lithium Batteries", "battery", "lithium-batteries"],
  ["Circuit Breakers", "breaker", "breakers"], ["Solar Panels", "panel", "solar-panels"],
  ["Electrical Tools", "drill", "tools"], ["Voltage Protectors", "protector", "voltage-protectors"],
  ["Solar Structure", "structure", "solar-structure"], ["Accessories", "accessories", "accessories"],
];
const brands = ["Growatt", "Solis", "Deye", "Luminous", "Huawei", "Inverex", "Longi", "Trina Solar"];

export default function Home() {
  return (
    <main className="container py-3 py-lg-4">
      <Slider />

      <section className="mb-5">
        <div className="mp-head"><h2>Shop by category</h2></div>
        <div className="row row-cols-2 row-cols-sm-4 row-cols-lg-8 g-3">
          {categories.map(([name, art, slug]) => (
            <div key={slug} className="col">
              <Link href={`/collections/${slug}`} className="mp-cat"><span><Art type={art} label={name} /></span>{name}</Link>
              
            </div>
          ))}
        </div>
      </section>

      <ProductRow title="Special discounts" text="Save more on selected solar products." href="/collections/special-discounts" products={special} />
      <ProductRow title="Hot deals" text="Everything for your solar setup, in one place." href="/collections/hot-deals" products={hot} />

      <section className="mp-brands" aria-label="Brands">{brands.map((b) => <span key={b}>{b}</span>)}</section>
    </main>
  );
}