import { useState } from "react";
import {
  FREE_DELIVERY_THRESHOLD,
  DELIVERY_FEE,
  PROMO_CODES,
} from "../../constant/index";

/**
 * CartPanel — sticky sidebar (desktop) / bottom drawer (mobile) showing:
 *  - Cart items with qty controls
 *  - Promo code entry
 *  - Bill summary (subtotal, delivery, discount, total)
 *  - Checkout button
 *
 * Props:
 *  cart         {{ [id]: qty }}  current cart state
 *  products     {object[]}       full product list (for name/price lookup)
 *  mobileOpen   {boolean}        whether the mobile drawer is visible
 *  onChangeQty  {fn}             (id, delta) → update cart
 *  onCheckout   {fn}             open checkout modal
 */
export default function CartPanel({
  cart,
  products,
  mobileOpen,
  onChangeQty,
  onCheckout,
}) {
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoMsg, setPromoMsg] = useState({ text: "", type: "" });

  // ── Derived totals ───────────────────────────────────────────────────────────
  const items = Object.entries(cart).filter(([, q]) => q > 0);

  const subtotal = items.reduce((sum, [id, q]) => {
    const p = products.find((x) => x.id === Number(id));
    return sum + (p ? p.price * q : 0);
  }, 0);

  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const discountRate = promoApplied ? PROMO_CODES.QUICK10 : 0;
  const discount = Math.round(subtotal * discountRate);
  const total = subtotal + delivery - discount;

  // ── Promo handler ────────────────────────────────────────────────────────────
  function applyPromo() {
    if (promoApplied) return;
    const code = promoCode.trim().toUpperCase();

    if (PROMO_CODES[code] !== undefined) {
      setPromoApplied(true);
      setPromoMsg({ text: "🎉 10% discount applied!", type: "success" });
    } else {
      setPromoMsg({ text: "❌ Invalid promo code", type: "error" });
      setTimeout(() => setPromoMsg({ text: "", type: "" }), 2500);
    }
  }

  return (
    <div className={`cart-panel ${mobileOpen ? "mobile-open" : ""}`}>
      {/* Header */}
      <div className="cart-header">
        <div className="cart-title">Your Cart</div>
        <div className="cart-delivery">
          🕐 Delivery in <b>10 min</b>
        </div>
      </div>

      {/* Empty state */}
      {items.length === 0 ? (
        <div className="cart-empty">
          <span className="cart-empty-icon">🛒</span>
          <p>Your cart is empty</p>
          <small style={{ color: "var(--muted)", fontSize: "12px" }}>
            Add items to get started
          </small>
        </div>
      ) : (
        <>
          {/* Item list */}
          <div className="cart-items">
            {items.map(([id, q]) => {
              const p = products.find((x) => x.id === Number(id));
              if (!p) return null;
              return (
                <div className="cart-item" key={id}>
                  <div className="cart-item-img">{p.emoji}</div>
                  <div className="cart-item-info">
                    <div className="cart-item-name">{p.name}</div>
                    <div className="cart-item-price">₹{p.price * q}</div>
                  </div>
                  <div className="cart-item-qty">
                    <button
                      className="ciq-btn"
                      onClick={() => onChangeQty(p.id, -1)}
                    >
                      −
                    </button>
                    <span className="ciq-num">{q}</span>
                    <button
                      className="ciq-btn"
                      onClick={() => onChangeQty(p.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-divider" />

          {/* Promo code */}
          <div className="promo-row">
            <input
              className="promo-input"
              placeholder="Promo code (try QUICK10)"
              value={promoCode}
              disabled={promoApplied}
              onChange={(e) => setPromoCode(e.target.value)}
            />
            <button className="promo-apply" onClick={applyPromo}>
              {promoApplied ? "✓" : "Apply"}
            </button>
          </div>
          {promoMsg.text && (
            <div className={`promo-msg ${promoMsg.type}`}>
              {promoMsg.text}
            </div>
          )}

          {/* Bill rows */}
          <div className="bill-row">
            <span>Subtotal</span>
            <b>₹{subtotal}</b>
          </div>
          <div className="bill-row">
            <span>Delivery fee</span>
            <b>
              {delivery === 0 ? (
                <span style={{ color: "var(--green)" }}>Free</span>
              ) : (
                `₹${delivery}`
              )}
            </b>
          </div>
          {discount > 0 && (
            <div className="bill-row">
              <span>Promo discount</span>
              <b style={{ color: "var(--green)" }}>−₹{discount}</b>
            </div>
          )}

          <div className="cart-divider" />

          <div className="bill-total">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          {/* Checkout CTA */}
          <button className="btn-checkout" onClick={onCheckout}>
            <span>Proceed to Checkout</span>
            <span>₹{total} →</span>
          </button>
        </>
      )}
    </div>
  );
}