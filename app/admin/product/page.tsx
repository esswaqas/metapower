 "use client";

import { useEffect, useState } from "react";
import ProductForm, { type Product } from "./ProductForm";

import "./products.css";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  async function loadProducts() {
    try {
      setLoading(true);
      setError("");
      debugger

      const response = await fetch("/api/Products", { cache: "no-store" });
      const text = await response.text();
console.log("status:", response.status, "url:", response.url, "redirected:", response.redirected);
console.log("body:", text.slice(0, 300));
      const result =JSON.parse(text);//await response.json();
    

     
       
debugger
      if (!response.ok || !result.success)
         {
        throw new Error(result.message ?? "Unable to load products");
      }

      setProducts(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load products");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  // Lock page scroll and allow Esc to close while the modal is open
  useEffect(() => {
    if (!showForm) return;

    document.body.classList.add("modal-open");

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeForm();
    }
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showForm]);

  function closeForm() {
    setShowForm(false);
    setSelectedProduct(null);
  }

  function handleAdd() {
    setSelectedProduct(null);
    setShowForm(true);
  }

  function handleEdit(product: Product) {
    debugger
    setSelectedProduct(product);
    setShowForm(true);
  }

  async function handleDelete(id?: string) {
    if (!id) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );
    if (!confirmed) return;

    try {
      const response = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message ?? "Unable to delete product");
      }

      alert(result.message);
      await loadProducts();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Unable to delete product");
    }
  }

  function handleSaved() {
    closeForm();
    loadProducts();
  }

  const filteredProducts = products.filter((product) =>
       (product.Name ?? "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products-container">
      <div className="products-header">
        <div>
          <h1>Products</h1>
          <p>Manage your product inventory</p>
        </div>

        <div className="header-buttons">
          <button className="btn btn-secondary" onClick={loadProducts}>
            Refresh
          </button>

          <button className="btn btn-primary" onClick={handleAdd}>
            + Add Product
          </button>
        </div>
      </div>

      {/* Bootstrap modal popup */}
      {showForm && (
        <>
          <div
            className="modal fade show d-block"
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            onClick={closeForm}
          >
            <div
              className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    {selectedProduct ? "Update Product" : "Add Product"}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={closeForm}
                  />
                </div>

                <div className="modal-body">
                  <ProductForm
                    product={selectedProduct}
                    onSaved={handleSaved}
                    onCancel={closeForm}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="modal-backdrop fade show" />
        </>
      )}

      <div className="products-card">
        <div className="products-toolbar">
          <h2>Product List</h2>

          <input
            type="text"
            placeholder="Search product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading-message">Loading products...</div>
        ) : (
          <div className="table-responsive">
            <table className="products-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Image</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Brand</th>
                  <th>Price</th>
                  <th>Discount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="empty-row">
                      No products found
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product, index) => (
                    <tr key={product._id}>
                      <td>{index + 1}</td>

                     <td>
  {product.Image && (
    <img
      src={product.Image}
      alt={product.Name}
      className="thumb"

    />
  )}
</td>

                      <td className="product-name">{product.Name?? "-"}</td>
                      <td>{product.Category ??"-"}</td>
                      <td>{product.Brand ??"-"}</td>
                      <td>{Number(product.Price ??"0").toLocaleString()}</td>
                      <td>{Number(product.DiscountPrice??"0").toLocaleString()}</td>

                      <td>
                        <span
                          className={
                            product.IsActive?? product.IsActive ? "status-active" : "status-inactive"
                          }
                        >
                          {product.IsActive?? product.IsActive ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn btn-edit"
                            onClick={() => handleEdit(product)}
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-delete"
                            onClick={() => handleDelete(product._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        <div className="products-footer">
          Total Products: {filteredProducts.length}
        </div>
      </div>
    </div>
  );
}