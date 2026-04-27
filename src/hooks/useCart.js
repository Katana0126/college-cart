import { useState, useRef } from "react";
import { INITIAL_PRODUCTS, TOAST_DURATION, ORDER_ID_PREFIX } from "../constant/index";

/**
 * useCart — centralises all cart, product, toast, and order state + logic.
 * Returns everything App and its children need.
 */
export function useCart() {
  // ── Products ────────────────────────────────────────────────────────────────
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [nextId, setNextId] = useState(100);

  // ── Cart  { [productId]: quantity } ─────────────────────────────────────────
  const [cart, setCart] = useState({});

  // ── UI state ─────────────────────────────────────────────────────────────────
  const [activeCat, setActiveCat] = useState("All");
  const [search, setSearch] = useState("");
  const [cartMobileOpen, setCartMobileOpen] = useState(false);

  // ── Modals ───────────────────────────────────────────────────────────────────
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");

  // ── Toast ────────────────────────────────────────────────────────────────────
  const [toast, setToast] = useState({ msg: "", visible: false });
  const toastTimer = useRef(null);

  // ── Derived values ───────────────────────────────────────────────────────────
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const filteredProducts = products.filter(
    (p) =>
      (activeCat === "All" || p.cat === activeCat) &&
      (!search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.cat.toLowerCase().includes(search.toLowerCase()))
  );

  // ── Functions ─────────────────────────────────────────────────────────────────

  /** Show a temporary toast message */
  function showToast(msg) {
    setToast({ msg, visible: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(
      () => setToast((t) => ({ ...t, visible: false })),
      TOAST_DURATION
    );
  }

  /** Add one unit of a product to the cart */
  function addToCart(id) {
    const p = products.find((x) => x.id === id);
    if (!p || !p.stock) return;
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    showToast(`${p.emoji} ${p.name} added to cart`);
  }

  /** Increment or decrement a cart item; removes it when qty reaches 0 */
  function changeQty(id, delta) {
    setCart((prev) => {
      const next = { ...prev, [id]: (prev[id] || 0) + delta };
      if (next[id] <= 0) delete next[id];
      return next;
    });
  }

  /** Add a brand-new product to the catalogue */
  function handleAddProduct(data) {
    const newId = nextId + 1;
    setNextId(newId);
    setProducts((prev) => [{ id: newId, ...data }, ...prev]);
    setActiveCat("All");
    showToast(`✅ "${data.name}" added!`);
  }

  /** Open checkout only when the cart has items */
  function openCheckout() {
    const hasItems = Object.entries(cart).some(([, q]) => q > 0);
    if (!hasItems) return;
    setShowCheckout(true);
  }

  /** Finalise the order: generate ID, switch to success modal */
  function placeOrder() {
    const oid =
      ORDER_ID_PREFIX + Math.floor(100000 + Math.random() * 900000);
    setOrderId(oid);
    setShowCheckout(false);
    setShowSuccess(true);
  }

  /** Clear cart and close success modal */
  function resetCart() {
    setCart({});
    setShowSuccess(false);
  }

  return {
    // state
    products,
    cart,
    cartCount,
    activeCat,
    search,
    cartMobileOpen,
    filteredProducts,
    toast,
    // modals
    showAddModal,
    showCheckout,
    showSuccess,
    orderId,
    // setters
    setActiveCat,
    setSearch,
    setCartMobileOpen,
    setShowAddModal,
    setShowCheckout,
    // actions
    addToCart,
    changeQty,
    handleAddProduct,
    openCheckout,
    placeOrder,
    resetCart,
  };
}