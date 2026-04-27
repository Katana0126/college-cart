import "./App.css";
import { useCart } from "./hooks/useCart";
import Navbar         from "./components/Navbar/Navbar";
import Hero           from "./components/Hero/Hero";
import CategoryStrip  from "./components/CategoryStrip/CategoryStrip";
import ProductCard    from "./components/ProductCard/ProductCard";
import CartPanel      from "./components/CartPanel/CartPanel";
import Toast          from "./components/Toast/Toast";
import AddProductModal from "./components/modals/AddProductModal";
import CheckoutModal   from "./components/modals/CheckoutModal";
import SuccessModal    from "./components/modals/SuccessModal";

/**
 * App — root component.
 * All state and business logic live in useCart(); this file only composes UI.
 */
export default function App() {
  const {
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
  } = useCart();

  return (
    <>
      {/* ── Navigation ───────────────────────────────────────────────────────── */}
      <Navbar
        search={search}
        onSearchChange={setSearch}
        cartCount={cartCount}
        onAddProduct={() => setShowAddModal(true)}
        onToggleCart={() => setCartMobileOpen((v) => !v)}
      />

      {/* ── Hero banner ──────────────────────────────────────────────────────── */}
      <Hero />

      {/* ── Category filter strip ────────────────────────────────────────────── */}
      <CategoryStrip activeCat={activeCat} onSelect={setActiveCat} />

      {/* ── Main content + cart sidebar ──────────────────────────────────────── */}
      <div className="main">
        {/* Product grid */}
        <div>
          <div className="section-title">
            {activeCat === "All" ? "All Products" : activeCat}
          </div>
          <div className="product-grid">
            {filteredProducts.length === 0 ? (
              <div
                style={{
                  gridColumn: "1/-1",
                  textAlign: "center",
                  padding: "60px 0",
                  color: "var(--muted)",
                }}
              >
                😕 No products found
              </div>
            ) : (
              filteredProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  qty={cart[p.id] || 0}
                  onAdd={addToCart}
                  onChangeQty={changeQty}
                />
              ))
            )}
          </div>
        </div>

        {/* Cart sidebar */}
        <CartPanel
          cart={cart}
          products={products}
          mobileOpen={cartMobileOpen}
          onChangeQty={changeQty}
          onCheckout={openCheckout}
        />
      </div>

      {/* ── Modals ───────────────────────────────────────────────────────────── */}
      <AddProductModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddProduct}
      />

      <CheckoutModal
        open={showCheckout}
        onClose={() => setShowCheckout(false)}
        onPlace={placeOrder}
      />

      <SuccessModal
        open={showSuccess}
        orderId={orderId}
        onContinue={resetCart}
      />

      {/* ── Toast notification ───────────────────────────────────────────────── */}
      <Toast message={toast.msg} visible={toast.visible} />
    </>
  );
}