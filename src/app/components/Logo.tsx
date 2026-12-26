const LETTERS = [['J', '#4285f4'], ['o', '#ea4335'], ['o', '#fbbc04'], ['s', '#4285f4'], ['u', '#34a853'], ['e', '#ea4335']];

export function Logo({ className, animate = false }: { className: string; animate?: boolean }) {
  return (
    <span aria-hidden="true" className={`vt-logo inline-block leading-none font-medium tracking-tight ${className}`} style={{ fontFamily: 'Joosue, sans-serif' }}>
      {LETTERS.map(([letter, color], i) => (
        <span
          key={i}
          className={`inline-block ${animate ? 'initial-hidden animate-letter-pop' : ''}`}
          style={{ color, animationDelay: animate ? `${i * 70}ms` : undefined }}
        >
          {letter}
        </span>
      ))}
    </span>
  );
}
