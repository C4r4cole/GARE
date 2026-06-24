export default function Footer() {
  return (
    <footer className="bg-[#171717] px-6 py-10 text-[#f4f1ea] md:px-16">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-2xl font-light">GARE</p>
          <p className="mt-2 text-sm text-white/60">
            Architecture & Réhabilitation
          </p>
        </div>

        <div className="text-sm leading-7 text-white/60">
          <p>contact.gare@architectes.org</p>
          <p>© 2026 GARE</p>
        </div>
      </div>
    </footer>
  );
}