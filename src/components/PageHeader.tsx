import Image from "next/image";
import Link from "next/link";
import Logo from "../assets/img/logo_L.webp";

/** Encabezado de las páginas interiores. */
export default function PageHeader() {
  return (
    <header className="h-18 px-6 md:px-10 flex justify-between items-center gap-6 bg-brand-navy text-white">
      <Link href="/" className="py-3">
        <Image
          src={Logo}
          alt="Encodev, ir al inicio"
          width={160}
          height={31}
          loading="eager"
          className="w-36 h-auto"
        />
      </Link>
      <Link
        href="/"
        className="py-3 text-sm font-bold hover:text-brand-orange transition-colors"
      >
        Volver al inicio
      </Link>
    </header>
  );
}
