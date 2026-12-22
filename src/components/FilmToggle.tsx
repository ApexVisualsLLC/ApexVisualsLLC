/* The pause and play button on every background film. */
export default function FilmToggle({
  playing,
  onClick,
  className = "",
}: {
  playing: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={playing ? "Pause background video" : "Play background video"}
      className={`absolute z-20 flex h-11 w-11 items-center justify-center rounded-full border border-fg/40 bg-black/30 text-fg transition-colors hover:bg-black/60 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5v14l11-7z" />}
      </svg>
    </button>
  );
}
