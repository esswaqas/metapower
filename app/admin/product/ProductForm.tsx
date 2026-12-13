 "use client";

import { useState } from "react";

export type Product = {
  _id?: string;
  Name: string;
  Category: string;
  Brand: string;
  Price: number;
  DiscountPrice: number;
  Image?: string;
  Description?: string;
  IsActive: boolean;
};

type Props = {
  product: Product | null;
  onSaved: () => void;
  onCancel: () => void;
};

export default function ProductForm({ product, onSaved, onCancel }: Props) 
{
  const [form, setForm] = useState<Product>(
    product ?? {
      Name: "",
      Category: "",
      Brand: "",
      Price: 0,
      DiscountPrice: 0,
      Image: "",
      Description: "",
      IsActive: true,
    }
  );
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function update<K extends keyof Product>(key: K, value: Product[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  // Upload image to Cloudinary through /api/upload
  async function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      setError("");

      const fd = new FormData();
      fd.append("file", file);

      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message ?? "Upload failed");
      }
      update("Image", result.data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  // POST for new product, PUT for existing product
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const isEdit = !!product?._id;
debugger
const url = isEdit ? `/api/Products/${product!._id}` : "/api/Products";
console.log("URL:", url);
      const res = await fetch(
        url,
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.Name,
            category: form.Category,
            brand: form.Brand,
            price: form.Price,
            discountPrice: form.DiscountPrice,
            image: form.Image,
            description: form.Description,
            isActive: form.IsActive,
          }),
        }
      );

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message ?? "Unable to save product");
      }
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save product");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="product-form">
      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <label>Product Name</label>
        <input
          required
          value={form.Name}
          onChange={(e) => update("Name", e.target.value)}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Category</label>
          <input
            value={form.Category}
            onChange={(e) => update("Category", e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Brand</label>
          <input
            value={form.Brand}
            onChange={(e) => update("Brand", e.target.value)}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Price</label>
          <input
            type="number"
            min={0}
             step="0.01"
            value={form.Price}
            onChange={(e) => update("Price", Number(e.target.value))}
          />
        </div>
        <div className="form-group">
          <label>Discount Price</label>
          <input
            type="number"
             step="0.01"
            min={0}
            value={form.DiscountPrice}
            onChange={(e) => update("DiscountPrice", Number(e.target.value))}
          />
        </div>
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          rows={3}
          value={form.Description ?? ""}
          onChange={(e) => update("Description", e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Product Image</label>
        <input type="file" accept="image/*" onChange={handleImage} />
        {uploading && <small>Uploading...</small>}

        {form.Image && (
          <div className="image-preview ">
            <img src={form.Image} alt="Preview" />
            <button
              type="button"
              className="btn btn-delete"
              onClick={() => update("Image", "")}
            >
              Remove
            </button>
          </div>
        )}
      </div>

      <label className="checkbox-row mt-5">
        <input
          type="checkbox"
          checked={form.IsActive}
          onChange={(e) => update("IsActive", e.target.checked)}
        />
        Active
      </label>

      <div className="modal-footer">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={saving || uploading}
        >
          {saving ? "Saving..." : product ? "Update" : "Save"}
        </button>
      </div>
    </form>
  );
}