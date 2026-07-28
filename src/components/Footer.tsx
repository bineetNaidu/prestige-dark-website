function GithubMark({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5C5.73.5.98 5.24.98 11.5c0 5 3.24 9.24 7.74 10.74.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.1-3.15.68-3.81-1.34-3.81-1.34-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.51-.29-5.15-1.26-5.15-5.6 0-1.24.44-2.24 1.17-3.03-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.16.91-.25 1.89-.38 2.86-.39.97 0 1.95.13 2.86.39 2.18-1.47 3.15-1.16 3.15-1.16.62 1.59.23 2.76.11 3.05.73.8 1.17 1.8 1.17 3.03 0 4.35-2.64 5.31-5.16 5.59.41.35.77 1.04.77 2.11 0 1.52-.01 2.75-.01 3.12 0 .3.2.66.79.55A10.52 10.52 0 0 0 23.02 11.5C23.02 5.24 18.27.5 12 .5z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-6 py-10 sm:px-10">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-emerald-500/[0.05] blur-[100px]" />
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-[13px] text-white/35">
          © {new Date().getFullYear()} Prestige Dark. Crafted for the editor you live in.
        </p>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-[13px] text-white/45 transition-colors hover:text-white/80"
        >
          <GithubMark size={15} />
          github.com/prestige-dark
        </a>
      </div>
    </footer>
  );
}
