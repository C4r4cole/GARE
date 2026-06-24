export default function Contact() {
  return (
    <section className="bg-[#f4f1ea] px-6 py-24 text-[#171717]">
      <p className="mb-6 text-sm uppercase tracking-[0.3em] text-[#ff5a31]">
        Contact
      </p>

      <h2 className="max-w-4xl text-4xl font-light leading-tight md:text-6xl">
        Vous avez un lieu à transformer ?
      </h2>

      <p className="mt-8 max-w-2xl text-lg leading-8 text-[#4a4a4a]">
        Parlons de son histoire, de ses usages et de ce qu’il peut devenir.
      </p>

      <a
        href="mailto:contact.gare@architectes.org"
        className="mt-10 inline-block border border-[#171717] px-6 py-4 text-sm uppercase tracking-[0.25em] transition-colors hover:bg-[#171717] hover:text-[#f4f1ea]"
      >
        Écrire à l’agence
      </a>
    </section>
  );
}