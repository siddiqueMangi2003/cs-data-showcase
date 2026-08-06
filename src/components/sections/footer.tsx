export function Footer() {
  return (
    <footer className="border-t border-border/50 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} Muhammad Siddique. All rights reserved.</p>
        <p>Built with React, Tailwind CSS &amp; curiosity.</p>
      </div>
    </footer>
  );
}
