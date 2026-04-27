
export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <h1>
            Groceries delivered
            <br />
            in <em>10 minutes</em>
          </h1>
          <p>Fresh produce, dairy, snacks & more — right at your door.</p>
          <div className="delivery-chips">
            <div className="chip">
              <b>10 min</b> express delivery
            </div>
            <div className="chip">
              <b>₹0</b> delivery on ₹199+
            </div>
            <div className="chip">
              <b>500+</b> products
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}