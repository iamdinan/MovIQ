/**
 * Footer — Persistent bottom bar shown on every screen.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/5 bg-cinema-950">
      <div className="mx-auto flex max-w-5xl items-center justify-center px-4 py-5">
        <p className="text-[11px] font-light tracking-[0.25em] text-zinc-600 uppercase">
          &copy; {year} &ensp;
          <span className="font-medium tracking-[0.3em] text-zinc-400">
            Made with ❤️ by Dinan
          </span>
        </p>
      </div>
    </footer>
  );
}
