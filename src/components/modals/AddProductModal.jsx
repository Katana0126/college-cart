import { useState } from "react";
import { CATEGORIES, EMOJIS } from "../../constant/index";

/**
 * AddProductModal — form modal for adding a new product to the catalogue.
 *
 * Props:
 *  open    {boolean}  whether the modal is visible
 *  onClose {fn}       close without saving
 *  onAdd   {fn}       called with the new product data object
 */
export default function AddProductModal({ open, onClose, onAdd }) {
  const [name, setName]       = useState("");
  const [cat, setCat]         = useState("Fruits");
  const [price, setPrice]     = useState("");
  const [original, setOriginal] = useState("");
  const [qty, setQty]         = useState("");
  const [emoji, setEmoji]     = useState(EMOJIS[0]);
  const [outStock, setOutStock] = useState("0");

  // ── Reset all fields ─────────────────────────────────────────────────────────
  function resetForm() {
    setName("");
    setPrice("");
    setOriginal("");
    setQty("");
    setEmoji(EMOJIS[0]);
    setOutStock("0");
    setCat("Fruits");
  }

  // ── Submit handler ───────────────────────────────────────────────────────────
  function handleAdd() {
    if (!name.trim() || !price) {
      alert("Name and price are required");
      return;
    }
    onAdd({
      name:     name.trim(),
      cat,
      price:    parseFloat(price),
      original: parseFloat(original) || null,
      qty:      qty.trim(),
      emoji,
      stock:    outStock !== "1",
    });
    resetForm();
    onClose();
  }

  // ── Close & reset ────────────────────────────────────────────────────────────
  function handleClose() {
    resetForm();
    onClose();
  }

  if (!open) return null;

  return (
    <div
      className="modal-overlay open"
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div className="modal">
        <h2>➕ Add New Product</h2>

        <div className="form-group">
          <label>Product Name *</label>
          <input
            type="text"
            placeholder="e.g. Organic Tomatoes"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Category *</label>
          <select value={cat} onChange={(e) => setCat(e.target.value)}>
            {CATEGORIES.filter((c) => c !== "All").map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Price (₹) *</label>
          <input
            type="number"
            placeholder="e.g. 49"
            min="1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Original Price (₹) — leave blank if no discount</label>
          <input
            type="number"
            placeholder="e.g. 69"
            min="1"
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Quantity / Weight</label>
          <input
            type="text"
            placeholder="e.g. 500g, 1L, Pack of 6"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Pick an Emoji (product icon) *</label>
          <div className="emoji-picker">
            {EMOJIS.map((e) => (
              <span
                key={e}
                className={`emoji-opt ${e === emoji ? "selected" : ""}`}
                onClick={() => setEmoji(e)}
              >
                {e}
              </span>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Mark as out of stock?</label>
          <select value={outStock} onChange={(e) => setOutStock(e.target.value)}>
            <option value="0">In Stock</option>
            <option value="1">Out of Stock</option>
          </select>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={handleClose}>
            Cancel
          </button>
          <button className="btn-primary" onClick={handleAdd}>
            Add Product
          </button>
        </div>
      </div>
    </div>
  );
}