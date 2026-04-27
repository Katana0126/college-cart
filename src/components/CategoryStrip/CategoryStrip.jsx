import { CATEGORIES, CAT_EMOJI } from "../../constant/index";

/**
 * CategoryStrip — horizontally scrollable row of category filter buttons.
 *
 * Props:
 *  activeCat  {string}  currently selected category
 *  onSelect   {fn}      called with the chosen category string
 */
export default function CategoryStrip({ activeCat, onSelect }) {
  return (
    <div className="cat-strip">
      <div className="cat-inner">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`cat-btn ${c === activeCat ? "active" : ""}`}
            onClick={() => onSelect(c)}
          >
            <span className="cat-icon">{CAT_EMOJI[c] || "🏪"}</span>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}