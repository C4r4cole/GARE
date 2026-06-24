import Image from "next/image";

export default function Navbar() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full">
      <nav className="flex items-start justify-between px-6 py-6 md:px-10 md:py-8">
        <a href="/" className="relative h-20 w-20 md:h-28 md:w-28">
          <Image
            src="/images/logo-orange.png"
            alt="Logo GARE"
            fill
            priority
            className="object-contain"
          />
        </a>

        <button className="pt-2 text-sm uppercase tracking-[0.25em] text-white">
          Menu
        </button>
      </nav>

      {/* TODO: later — shrink logo on scroll and test mix-blend-difference */}
    </header>
  );
}