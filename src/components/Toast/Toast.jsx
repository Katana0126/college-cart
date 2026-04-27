/**
 * Toast — ephemeral notification bar at the bottom of the screen.
 * Visibility is driven by the `visible` prop (managed in useCart).
 */
export default function Toast({ message, visible }) {
  return (
    <div className={`toast ${visible ? "show" : ""}`}>{message}</div>
  );
}