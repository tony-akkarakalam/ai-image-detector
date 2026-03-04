export default function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-3xl border border-white/15 bg-white/10 backdrop-blur-xl shadow-neon ${className}`}
    >
      {children}
    </div>
  );
}
