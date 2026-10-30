import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { person } from '@/data/portfolio';

export function Footer() {
  return <footer className="footer shell"><div className="footer-top"><Link href="/" className="wordmark">ig<span className="red">.</span></Link><p>Still early. Already building.</p><a href="#top" className="back-top">Back to top <ArrowUp size={17} aria-hidden /></a></div><div className="footer-name" aria-hidden="true">IVAN GEORGE<span>.</span></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Ivan George</span><div><a href={person.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} aria-hidden /></a><a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} aria-hidden /></a><a href={person.resume} download>Resume <ArrowUpRight size={13} aria-hidden /></a></div><span>Built with intent.</span></div></footer>;
}
