/**
 * Navbar — sticky top bar with logo, location pill, search and action buttons.
 *
 * Props:
 *  search         {string}   controlled search value
 *  onSearchChange {fn}       called on input change
 *  cartCount      {number}   total items in cart (shown on badge)
 *  onAddProduct   {fn}       opens Add Product modal
 *  onToggleCart   {fn}       toggles mobile cart drawer
 */

import { IoCartOutline } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";

export default function Navbar({
  search,
  onSearchChange,
  cartCount,
  onAddProduct,
  onToggleCart,
}) {
  return (
    <nav>
      <div className="logo">
        ⚡<span>quick</span>mart
      </div>

      <div className="location-pill">
        <span>
          Deliver to <b>Home</b>
        </span>
      </div>

      <div className="search-bar">
        <span className="search-icon"> <FaSearch /> </span>
        <input
          type="text"
          placeholder="Search for groceries, veggies, snacks..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="nav-right">
        <button className="btn-add-product" onClick={onAddProduct}>
          ＋ Add Product
        </button>
        <button className="btn-cart" onClick={onToggleCart}>
          <IoCartOutline /> Cart
          <span className="cart-badge">{cartCount}</span>
        </button>
      </div>
    </nav>
  );
}