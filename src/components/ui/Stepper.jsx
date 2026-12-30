export default function Stepper({ total, current }) {
  return (
    <div className="flex items-center gap-2 mb-8" aria-label={`Step ${current + 1} of ${total}`}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
            i <= current ? 'bg-accent' : 'bg-border'
          }`}
        />
      ))}
    </div>
  );
}
