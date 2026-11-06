import Image from "next/image";
export default function CustomSpinner({ label = "Opening a world of possibilities…", compact = false }: { label?: string; compact?: boolean }) {
  return <div className={`portal-loading ${compact ? "is-compact" : ""}`} role="status" aria-live="polite"><div className="portal-spinner" aria-hidden="true"><span className="spinner-orbit orbit-gold" /><span className="spinner-orbit orbit-blue" /><span className="spinner-orbit orbit-green" /><div className="spinner-core"><Image src="/image.png" alt="" width={46} height={53} /></div></div><div><strong>Dream Alive Network</strong><p>{label}</p></div></div>;
}
