// Big shortcut to Casey's Hermes agent on Telegram. Added 2026-12-24.
export function HermesButton() {
  return (
    <div className="mx-3 mt-3">
      <a
        href="https://t.me/Hermy_TheAgent_Bot"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Hermes on Telegram"
        className="flex min-h-[104px] w-full items-center justify-center gap-4 rounded-3xl border-2 border-amber-300/70 bg-gradient-to-r from-amber-500/25 via-fuchsia-500/20 to-cyan-500/25 px-5 py-4 shadow-[0_0_32px_rgba(251,191,36,0.28)] transition active:scale-[0.99]"
      >
        <span aria-hidden="true" className="text-5xl leading-none">🪽</span>
        <span className="flex flex-col items-start">
          <span className="bg-gradient-to-r from-amber-200 via-fuchsia-200 to-cyan-200 bg-clip-text font-display text-[clamp(2rem,9vw,2.75rem)] font-extrabold uppercase leading-none tracking-[0.12em] text-transparent">
            Hermes
          </span>
          <span className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-white/60">
            Open my Hermes chat on Telegram
          </span>
        </span>
      </a>
    </div>
  );
}
