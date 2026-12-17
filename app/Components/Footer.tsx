 
import Link from "next/link";
import logo from '../images/logo/companyLogo.png'
import Image from "next/image";
type FooterLink = { label: string; href: string };
type Perk = { icon: string; title: string; text: string };

/* ---------- Edit these with your real details ---------- */
const SITE = {
  name: "META",
  accent: "POWER",
  tagline: "Premium solar inverters, lithium batteries and electrical equipment.",
  address: ["Meta Power Store, Shop # 00,", "Main G.T. Road, Gujranwala,", "Punjab, Pakistan."],
  phone: "0300-0000000",
  whatsapp: "923000000000",
  email: "contact@metapower.pk",
  year: new Date().getFullYear(),
};

const perks: Perk[] = [
  { icon: "💰", title: "Quality and Saving", text: "Comprehensive quality control and affordable prices" },
  { icon: "🚚", title: "Fast Shipping", text: "24 hours order confirmation and delivery within 2 to 5 days" },
  { icon: "🔒", title: "Payment Security", text: "We prioritize the security and reliability of every transaction" },
  { icon: "💬", title: "Have Questions?", text: "Customer service – we're here and happy to help!" },
];

const hotLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "Blogs", href: "/blogs" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact" },
  { label: "Track Order", href: "/track-order" },
];

const infoLinks: FooterLink[] = [
  { label: "Warranty Policy", href: "/warranty-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Return / Replacement Policy", href: "/refund-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Taxes", href: "/taxes" },
];

const socials: { label: string; icon: string; href: string }[] = [
  { label: "Facebook", icon: "f", href: "https://facebook.com/" },
  { label: "Instagram", icon: "in", href: "https://instagram.com/" },
  { label: "TikTok", icon: "♪", href: "https://tiktok.com/" },
  { label: "YouTube", icon: "▶", href: "https://youtube.com/" },
];

const payments = ["Cash on Delivery", "Bank Transfer", "JazzCash", "Easypaisa", "Visa", "Mastercard"];

export default function Footer() {
  return (
    <>
      <style>{`
        .mp-footer { background:#0a2a6b; color:#cfd9ee; }
        .mp-footer a { color:#cfd9ee; text-decoration:none; }
        .mp-footer a:hover { color:#ffc815; }
        .mp-footer h3 { color:#fff; font-size:1rem; font-weight:700; margin-bottom:1rem; position:relative; padding-bottom:.6rem; }
        .mp-footer h3::after { content:""; position:absolute; left:0; bottom:0; width:36px; height:3px; background:#ffc815; border-radius:2px; }
        .mp-perks { background:#eef3fb; }
        .mp-perk-ico { width:52px; height:52px; border-radius:50%; background:#fff; display:flex; align-items:center;
          justify-content:center; font-size:1.5rem; flex-shrink:0; box-shadow:0 2px 8px rgba(15,61,145,.12); }
        .mp-social { width:38px; height:38px; border-radius:50%; background:rgba(255,255,255,.12); color:#fff !important;
          display:inline-flex; align-items:center; justify-content:center; font-weight:700; font-size:.85rem; transition:background .2s; }
        .mp-social:hover { background:#ffc815; color:#0a2a6b !important; }
        .mp-pay { background:#fff; color:#0a2a6b; border-radius:.35rem; font-size:.72rem; font-weight:700; padding:.3rem .6rem; }
        .mp-flogo { font-weight:800; font-size:1.5rem; color:#fff; letter-spacing:.5px; }
        .mp-flogo b { color:#ffc815; }
      `}</style>

      <footer>
        {/* ===== Why shop with us ===== */}
        <section className="mp-perks py-4" aria-label="Why shop with us">
          <div className="container">
            <div className="row g-3">
              {perks.map((p) => (
                <div key={p.title} className="col-12 col-sm-6 col-lg-3 d-flex align-items-center gap-3">
                  <div className="mp-perk-ico" aria-hidden>{p.icon}</div>
                  <div>
                    <div className="fw-bold small text-uppercase">{p.title}</div>
                    <div className="text-muted small">{p.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Main footer ===== */}
        <div className="mp-footer pt-5 pb-3">
          <div className="container">
            <div className="row g-4">
              <div className="col-12 col-lg-4">
                <div className="mp-flogo mb-2">
                  <Image src={logo} alt="Logo" width={300} />
                   {/* {SITE.name} <b>{SITE.accent}</b> */}
                   </div>
                <p className="small pe-lg-4">{SITE.tagline}</p>
                <h3 className="mt-4">Social Links</h3>
                <div className="d-flex gap-2">
                  {socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="mp-social" aria-label={s.label}>
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>

              <div className="col-12 col-sm-6 col-lg-3">
                <h3>Contact Us</h3>
                <address className="small mb-2">
                  {SITE.address.map((line) => <span key={line} className="d-block">{line}</span>)}
                </address>
                <ul className="list-unstyled small mb-0">
                  <li className="mb-1">
                    💬 WhatsApp:{" "}
                    <a href={`https://api.whatsapp.com/send?phone=${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">
                      {SITE.phone}
                    </a>
                  </li>
                  <li>✉️ <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                </ul>
              </div>

              <div className="col-6 col-lg-2">
                <h3>Hot Links</h3>
                <ul className="list-unstyled small mb-0">
                  {hotLinks.map((l) => (
                    <li key={l.label} className="mb-2"><Link href={l.href}>{l.label}</Link></li>
                  ))}
                </ul>
              </div>

              <div className="col-6 col-lg-3">
                <h3>Further Info</h3>
                <ul className="list-unstyled small mb-0">
                  {infoLinks.map((l) => (
                    <li key={l.label} className="mb-2"><Link href={l.href}>{l.label}</Link></li>
                  ))}
                </ul>
              </div>
            </div>

            <hr className="my-4" style={{ borderColor: "rgba(255,255,255,.18)" }} />

            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
              <small>
                © {SITE.year} <Link href="/" className="fw-bold">{SITE.name} {SITE.accent}</Link>. All Rights Reserved.
              </small>
              <div className="d-flex flex-wrap justify-content-center gap-2" aria-label="Payment methods">
                {payments.map((p) => <span key={p} className="mp-pay">{p}</span>)}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}