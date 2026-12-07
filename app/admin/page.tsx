 import Link from "next/link";

export default function AdminHome() {
  return (
    <>
      <h3 className="mb-3">Dashboard</h3>
      <div className="row g-3">
        {[
          { href: "/admin/product", label: "Products", icon: "bi-box-seam" },
          { href: "/admin/brand", label: "Brands", icon: "bi-tags" },
          { href: "/admin/category", label: "Categories", icon: "bi-grid" },
        ].map((c) => (
          <div className="col-md-4" key={c.href}>
            <Link href={c.href} className="card text-decoration-none text-dark h-100">
              <div className="card-body">
                <i className={`bi ${c.icon} fs-3`}></i>
                <h5 className="mt-2 mb-0">Manage {c.label.toLowerCase()}</h5>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
