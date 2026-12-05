import { useEffect, useState } from "react";
import logoUrl from "../../assets/resik-mark.png";
import apkUrl from "../../app-release.apk?url";
import { DownloadIcon, MenuIcon } from "./Icons.jsx";

const links = [
  ["Cara kerja", "#cara-kerja"],
  ["Fitur", "#fitur"],
  ["Dampak", "#dampak"],
  ["Pengelola", "#pengelola"],
  ["Tanya jawab", "#faq"]
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let frameId = 0;
    const updateScrollState = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(window.scrollY > 24);
        setScrollProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
      });
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>
      <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${menuOpen ? "bg-forest py-2 shadow-card" : scrolled ? "bg-forest/95 py-2 shadow-card backdrop-blur-xl" : "bg-transparent py-3 sm:py-4"}`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12" aria-label="Navigasi utama">
          <a className="relative z-50 flex min-h-11 items-center gap-3 text-white" href="#beranda" aria-label="RESIK, kembali ke beranda" onClick={closeMenu}>
            <img className="h-9 w-9 rounded-xl object-cover sm:h-10 sm:w-10" src={logoUrl} alt="" width="40" height="40" />
            <span className="font-label text-sm font-extrabold tracking-[.18em]">
              RESIK
              <span className="mt-1 block text-[8px] font-medium tracking-[.22em] text-white/65">BANK SAMPAH DIGITAL</span>
            </span>
          </a>

          <button
            className="relative z-50 grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white/10 active:scale-95 focus-visible:outline-offset-4 md:hidden"
            type="button"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-links"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon open={menuOpen} />
          </button>

          <div
            className={`${menuOpen ? "fixed inset-0 flex flex-col justify-center gap-2 bg-forest-deep px-7 pb-10 pt-24" : "hidden"} md:static md:flex md:flex-row md:items-center md:justify-start md:gap-5 md:bg-transparent md:p-0`}
            id="primary-links"
          >
            <span className="mb-5 font-display text-4xl italic text-lime md:hidden">Pilah. Catat. Tumbuhkan.</span>
            {links.map(([label, href], index) => (
              <a
                className={`min-h-14 rounded-xl px-2 py-3 text-[clamp(1.8rem,8vw,2.4rem)] font-display leading-none text-white transition hover:text-lime focus-visible:text-lime md:min-h-11 md:rounded-lg md:px-2 md:py-2 md:text-sm md:font-sans ${menuOpen ? "hero-line" : ""}`}
                style={{ animationDelay: `${index * 70}ms` }}
                href={href}
                key={href}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
            <a className="button-wipe mt-5 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-lime px-5 text-sm font-bold text-forest-deep transition hover:shadow-glow active:scale-[.98] md:mt-0 md:min-h-11 md:w-auto md:text-xs" href={apkUrl} download="RESIK-Nasabah.apk" onClick={closeMenu}>
              <DownloadIcon size={17} />
              Unduh aplikasi
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
