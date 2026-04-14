"use client";

export function Footer() {
  const now = new Date().toDateString();

  return (
    <footer className="mx-auto mt-8 w-full max-w-5xl pb-10">
      <div className="y2k-border bg-white p-3">
        <div className="pixel-text flex flex-wrap items-center justify-between gap-2 text-2xl">
          <span>
            POLAROID.WALL v0.2 {"//"} {now} {"//"} ONLINE
          </span>
          <div className="flex gap-2">
            <a className="y2k-border bg-[var(--y2k-cream)] px-3 py-1 text-sm" href="https://github.com">
              GitHub
            </a>
            <a className="y2k-border bg-[var(--y2k-cream)] px-3 py-1 text-sm" href="https://twitter.com">
              Twitter
            </a>
            <a className="y2k-border bg-[var(--y2k-cream)] px-3 py-1 text-sm" href="tel:+916363239815">
              📞 +91 63632 39815
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

