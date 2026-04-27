import { useState } from "react";

/**
 * CheckoutModal — delivery details form shown before placing an order.
 *
 * Props:
 *  open    {boolean}  whether the modal is visible
 *  onClose {fn}       go back to cart
 *  onPlace {fn}       called when order is confirmed (all fields valid)
 */
export default function CheckoutModal({ open, onClose, onPlace }) {
  const [name, setName]       = useState("");
  const [phone, setPhone]     = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity]       = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");

  // ── Reset all fields ─────────────────────────────────────────────────────────
  function resetForm() {
    setName("");
    setPhone("");
    setAddress("");
    setCity("");
    setPayment("Cash on Delivery");
  }

  // ── Validate & submit ────────────────────────────────────────────────────────
  function handlePlace() {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      alert("Please fill all required fields");
      return;
    }
    onPlace();
    resetForm();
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
        <h2>🏠 Delivery Details</h2>

        <div className="form-group">
          <label>Full Name *</label>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Phone Number *</label>
          <input
            type="tel"
            placeholder="10-digit mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Delivery Address *</label>
          <textarea
            placeholder="Flat/House no., Street, Area..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>City</label>
          <input
            type="text"
            placeholder="e.g. Mumbai"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Payment Method</label>
          <select value={payment} onChange={(e) => setPayment(e.target.value)}>
            <option>Cash on Delivery</option>
            <option>UPI / PhonePe / GPay</option>
            <option>Credit / Debit Card</option>
            <option>Netbanking</option>
          </select>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={handleClose}>
            Back
          </button>
          <button className="btn-primary" onClick={handlePlace}>
            Place Order ⚡
          </button>
        </div>
      </div>
    </div>
  );
}