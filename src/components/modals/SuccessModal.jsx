import { useState, useEffect } from "react";

// Animated delivery progress steps
const STEP_LABELS = ["Order Placed", "Packing", "On the way", "Delivered"];

// Timeline: [delay ms, progressWidth %, stepsCompleted count]
const TIMELINE = [
  [0,    30,  1],
  [1500, 55,  2],
  [3500, 80,  3],
  [6000, 100, 4],
];

/**
 * SuccessModal — order confirmation with animated progress bar.
 *
 * Props:
 *  open      {boolean}  whether the modal is visible
 *  orderId   {string}   generated order ID to display
 *  onContinue {fn}      resets cart and closes modal
 */
export default function SuccessModal({ open, orderId, onContinue }) {
  const [progress, setProgress] = useState(25);
  const [stepsCount, setStepsCount] = useState(1);

  // Animate progress whenever the modal opens
  useEffect(() => {
    if (!open) return;

    const timers = TIMELINE.map(([delay, prog, steps]) =>
      setTimeout(() => {
        setProgress(prog);
        setStepsCount(steps);
      }, delay)
    );

    // Reset when modal closes
    return () => {
      timers.forEach(clearTimeout);
      setProgress(25);
      setStepsCount(1);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="modal-overlay open">
      <div className="modal success-modal">
        <span className="success-icon">🎉</span>
        <h2>Order Placed!</h2>
        <p>
          Your groceries are being packed and will arrive at your door in 10
          minutes.
        </p>

        <div className="order-id">
          Order ID: <b>{orderId}</b>
        </div>

        {/* Progress bar */}
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Step labels */}
        <div className="progress-steps">
          {STEP_LABELS.map((label, i) => (
            <span key={label} className={i < stepsCount ? "done" : ""}>
              {label}
            </span>
          ))}
        </div>

        <button className="btn-primary" onClick={onContinue}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}