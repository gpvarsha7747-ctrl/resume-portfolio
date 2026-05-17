import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-surface-base">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-text-muted">
          &copy; {year} G.P Varsha. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link href="https://github.com/gpvarsha7747-ctrl" className="text-sm text-text-secondary hover:text-brand-accent transition-colors" target="_blank" rel="noopener noreferrer">
            GitHub
          </Link>
          <Link href="https://linkedin.com/in/gpvarsha" className="text-sm text-text-secondary hover:text-brand-accent transition-colors" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </Link>
          <Link href="mailto:gpvarsha0930@gmail.com" className="text-sm text-text-secondary hover:text-brand-accent transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
