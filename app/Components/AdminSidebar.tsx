"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

import "bootstrap-icons/font/bootstrap-icons.css";

const links = [
  { href: "/admin", label: "Dashboard", icon: "bi-speedometer2" },
  { href: "/admin/product", label: "Products", icon: "bi-box-seam" },
  { href: "/admin/brand", label: "Brands", icon: "bi-tags" },
  { href: "/admin/category", label: "Categories", icon: "bi-grid" },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="bg-dark text-white p-3" style={{ width: 230, minHeight: "100vh" }}>
      <h5 className="mb-4">Admin panel</h5>
      <ul className="nav nav-pills flex-column gap-1">
        {links.map((l) => (
          <li key={l.href} className="nav-item">
            <Link
              href={l.href}
              className={`nav-link text-white ${pathname === l.href ? "active" : ""}`}
            >
              <i className={`bi ${l.icon} me-2`}></i>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <hr />
      <Link href="/" className="nav-link text-white-50">
        <i className="bi bi-arrow-left me-2"></i>View website
      </Link>
    </aside>
  );
}