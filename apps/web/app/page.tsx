/**
 * WAYNAH's supplied original experience is served from the public asset bundle.
 * Keeping it in a same-origin iframe preserves its authored HTML/CSS/JS and
 * isolates its legacy globals from the Next.js application runtime.
 * All existing App Router pages, API handlers, auth providers and data contracts
 * remain available at their existing paths.
 */
export default function PublicHomePage() {
  return (
    <main className="h-[100svh] min-h-[100svh] w-full overflow-hidden bg-slate-100">
      <iframe
        title="وَيْنَه؟ — WAYNAH"
        src="/waynah-original/index.html"
        className="block h-full min-h-[100svh] w-full border-0"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </main>
  );
}
