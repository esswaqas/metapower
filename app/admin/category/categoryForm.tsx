 "use client";

import { useState } from "react";
import "../product/products.css";  
export type Product = {
  _id?: string;
  Name: string;
  Image?: string;
  IsActive: boolean;
};

type Props = {
  product: Product | null;
  onSaved: () => void;
  onCancel: () => void;
};

export default function CategoryForm({ product, onSaved, onCancel }: Props) 
{
  const [form, setForm] = useState<Product>(
    product ?? {
      Name: "",
      Image: "",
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
//alert(product?._id)
      const isEdit = !!product?._id;
debugger
const url = isEdit ? `/api/Category/${product!._id}` : "/api/Category";
console.log("URL:", url);
      const res = await fetch(
        url,
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.Name,
             image: form.Image,
            isActive: form.IsActive,
          }),
        }
      );

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message ?? "Unable to save category");
      }
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save category");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="product-form">
      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <label>Name</label>
        <input
          required
          value={form.Name}
          onChange={(e) => update("Name", e.target.value)}
        />
      </div>
      
 <div className="form-group">
        <label>Image</label>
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
 
 
  <div className="form-group"> 

      <label className="checkbox-row mt-3 mb-3">
        <input
          type="checkbox"
          checked={form.IsActive}
          onChange={(e) => update("IsActive", e.target.checked)}
        />
        Active
      </label>
 </div>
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