import Link from "next/link";
export const metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() { return <main id="main-content" className="da-state"><span className="da-eyebrow">DREAM ALIVE NETWORK · 404</span><h1>Let’s find another path.</h1><p>This page may have moved, or the opportunity is no longer available.</p><Link className="da-button da-dark" href="/">Explore opportunities ↗</Link></main>; }
