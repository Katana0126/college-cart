/**
 * ProductCard — displays a single product with add-to-cart / qty controls.
 *
 * Props:
 *  product     {object}  product data object from INITIAL_PRODUCTS
 *  qty         {number}  current quantity in cart (0 = not in cart)
 *  onAdd       {fn}      called with product.id when "+" is first pressed
 *  onChangeQty {fn}      called with (product.id, delta) for +1 / -1
 */
export default function ProductCard({ product, qty, onAdd, onChangeQty }) {
  // Calculate discount percentage when an original price exists
  const disc = product.original
    ? Math.round((1 - product.price / product.original) * 100)
    : 0;

  return (
    <div className="product-card">
      {/* Badges */}
      {!product.stock && <div className="out-badge">Out of Stock</div>}
      {disc > 0 && <div className="discount-badge">{disc}% OFF</div>}

      {/* Emoji image */}
      <div className="product-img">{product.emoji}</div>

      <div className="product-body">
        <div className="product-name">{product.name}</div>
        <div className="product-qty">{product.qty || ""}</div>

        <div className="product-footer">
          {/* Price */}
          <div>
            {product.original && (
              <span className="original-price">₹{product.original}</span>
            )}
            <span className="product-price">₹{product.price}</span>
          </div>

          {/* Add / qty control */}
          {product.stock ? (
            qty === 0 ? (
              <button className="add-btn" onClick={() => onAdd(product.id)}>
                +
              </button>
            ) : (
              <div className="qty-control">
                <button
                  className="qty-btn"
                  onClick={() => onChangeQty(product.id, -1)}
                >
                  −
                </button>
                <span className="qty-num">{qty}</span>
                <button
                  className="qty-btn"
                  onClick={() => onChangeQty(product.id, 1)}
                >
                  +
                </button>
              </div>
            )
          ) : (
            <button
              className="add-btn"
              disabled
              style={{ opacity: 0.4, cursor: "not-allowed" }}
            >
              +
            </button>
          )}
        </div>
      </div>
    </div>
  );
}