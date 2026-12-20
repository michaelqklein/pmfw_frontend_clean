// Gently floating music notes, drawn behind a page's content.
// Purely decorative: hidden from screen readers, ignores clicks,
// and stays still for visitors who ask for reduced motion.

const notes: {
  symbol: string;
  left: string;
  size: string;
  duration: string;
  delay: string;
  yellow?: boolean;
}[] = [
  { symbol: "♪", left: "4%", size: "2.5rem", duration: "16s", delay: "0s" },
  { symbol: "♫", left: "14%", size: "3.5rem", duration: "21s", delay: "-6s" },
  { symbol: "♩", left: "24%", size: "2rem", duration: "18s", delay: "-12s" },
  { symbol: "♬", left: "36%", size: "3rem", duration: "24s", delay: "-3s" },
  { symbol: "♪", left: "48%", size: "2.25rem", duration: "19s", delay: "-15s" },
  { symbol: "♫", left: "60%", size: "2.75rem", duration: "22s", delay: "-9s" },
  { symbol: "♩", left: "71%", size: "3.25rem", duration: "17s", delay: "-4s" },
  { symbol: "♬", left: "82%", size: "2.5rem", duration: "23s", delay: "-18s" },
  { symbol: "♪", left: "92%", size: "3rem", duration: "20s", delay: "-10s" },
  {
    symbol: "𝄞",
    left: "9%",
    size: "4rem",
    duration: "26s",
    delay: "-20s",
    yellow: true,
  },
  {
    symbol: "♫",
    left: "42%",
    size: "2rem",
    duration: "15s",
    delay: "-7s",
    yellow: true,
  },
  {
    symbol: "𝄞",
    left: "66%",
    size: "3.5rem",
    duration: "25s",
    delay: "-13s",
    yellow: true,
  },
  {
    symbol: "♩",
    left: "87%",
    size: "2.25rem",
    duration: "18s",
    delay: "-2s",
    yellow: true,
  },
];

export default function MusicNotesBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      {notes.map((n, i) => (
        <span
          key={i}
          className={`music-note absolute bottom-0 ${
            n.yellow ? "text-yellow-400" : "text-green-500"
          }`}
          style={{
            left: n.left,
            fontSize: n.size,
            animationDuration: n.duration,
            animationDelay: n.delay,
          }}
        >
          {n.symbol}
        </span>
      ))}
    </div>
  );
}
