'use client';
import Link from 'next/link';
export default function ErrorPage({ reset }: { reset: () => void }) { return <div className="page-intro shell error-page"><span className="eyebrow red">SOMETHING INTERRUPTED THE STORY.</span><h1>Let’s try<br />that again<span className="red">.</span></h1><p>The page couldn’t finish loading.</p><button className="action action-primary" onClick={reset}>Try again ↗</button><Link className="text-link" href="/">Return home</Link></div>; }
