import { navLinks } from "@/lib/data";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="container-main flex h-16 items-center justify-between">
        <a href="#home" className="text-sm font-semibold tracking-[0.25em] text-white">
          PALAK
        </a>

        <nav className="hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-white/70 transition hover:text-white"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}