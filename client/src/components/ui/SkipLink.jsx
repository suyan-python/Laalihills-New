// First focusable thing on every page. Hidden above the viewport until it has focus.
// Styled with Tailwind utilities as the reference example for new components.
export default function SkipLink() {
  return (
    <a
      href="#main"
      className="fixed left-2 top-2 z-40 -translate-y-24 bg-ink px-4 py-2 text-paper transition-transform focus:translate-y-0"
    >
      Skip to content
    </a>
  );
}
