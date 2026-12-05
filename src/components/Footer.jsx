import logoUrl from "../../assets/resik-mark.png";
import Reveal from "./Reveal.jsx";

export default function Footer() {
  return (
    <footer className="bg-forest-deep px-5 pb-8 text-white sm:px-8 lg:px-12">
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-end sm:justify-between">
        <a className="flex items-center gap-3" href="#beranda" aria-label="RESIK, kembali ke atas">
          <img src={logoUrl} alt="" width="34" height="34" className="h-[34px] w-[34px] rounded-lg" />
          <span className="font-label text-xs font-extrabold tracking-[.17em]">
            RESIK
            <span className="mt-1 block text-[8px] font-normal tracking-[.18em] text-white/65">BANK SAMPAH DIGITAL</span>
          </span>
        </a>
        <div className="flex flex-col gap-2 text-[10px] text-white/65 sm:items-end">
          <p>Langkah kecil, dicatat dengan baik.</p>
          <p className="font-display text-sm italic text-lime/80">Dibuat dengan sabar di Malang.</p>
        </div>
        <p className="text-[9px] text-white/60 sm:text-right">© {new Date().getFullYear()} RESIK</p>
      </Reveal>
    </footer>
  );
}
