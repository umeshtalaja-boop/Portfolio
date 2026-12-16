/** The "LB" monogram, traced from the original mark. Inherits the text color. */
export default function Logo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 78"
      className={className}
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden
    >
      <path d="M17.5 0L17.5 43.5L37 43.5L19.5 61.7L0 61.7L0 18.7Z" />
      <path d="M37.3 12L78.2 12L91.4 25.6L75.8 41.3L51.3 41.3L17.4 75.7L7.7 77.9L54 30.3L73 30.3L76.5 27L73.4 23.8L48.8 23.8Z" />
      <path d="M87 33.5L100 46.3L83.4 63.6L37.1 63.6L49.2 51.3L78.9 51.3L83.4 46.3L78.9 41.1Z" />
    </svg>
  );
}
