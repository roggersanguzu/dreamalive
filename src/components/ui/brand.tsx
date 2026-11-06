import Image from "next/image";
import Link from "next/link";
export default function Brand({ inverse = false }: { inverse?: boolean }) {
  return <Link href="/" className={`portal-brand ${inverse ? "portal-brand-inverse" : ""}`} aria-label="Dream Alive Network home"><span className="portal-logo-frame"><Image src="/image.png" width={64} height={72} alt="Dream Alive Network" priority /></span><span className="portal-wordmark">Dream <strong>Alive</strong><small>NETWORK</small></span></Link>;
}
