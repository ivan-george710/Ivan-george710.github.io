import Link from 'next/link';
import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="footer shell">
      <Link href="/" className="wordmark">Ivan George.</Link>
      <span>© {new Date().getFullYear()} Ivan George</span>
      <a href="#top">Back to top <ArrowUp size={17} aria-hidden /></a>
    </footer>
  );
}
