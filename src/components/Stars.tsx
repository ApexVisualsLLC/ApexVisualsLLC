/** Five stars, for reviews that were given five. */
export default function Stars({ className = "" }: { className?: string }) {
  return (
    <span role="img" aria-label="5 out of 5 stars" className={`flex gap-1 leading-none text-[#f0c265] ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} aria-hidden="true">★</span>
      ))}
    </span>
  );
}
