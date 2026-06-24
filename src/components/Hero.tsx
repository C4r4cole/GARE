import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="Équipe GARE"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/25" />

      <div className="absolute inset-0 flex flex-col justify-end px-6 pb-12 md:px-16 md:pb-20">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#ff5a31]">
          Architecture & Réhabilitation
        </p>

        <h1 className="max-w-4xl text-5xl font-light leading-none text-white md:text-7xl">
          Transformer
          <br />
          sans effacer.
        </h1>
      </div>
    </section>
  );
}