import { words } from "@/lib/content";

export default function Marquee() {
  const set = [...words, ...words];
  const items = [...set, ...set];
  return (
    <div className="marq" aria-hidden="true">
      <div className="track">
        {items.map((w, i) => <span key={i}>{w}</span>)}
      </div>
    </div>
  );
}
