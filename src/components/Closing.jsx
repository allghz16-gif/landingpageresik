import apkUrl from "../../app-release.apk?url";
import Reveal from "./Reveal.jsx";
import { ArrowIcon, DownloadIcon, LeafIcon } from "./Icons.jsx";

export default function Closing() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-deep py-24 text-white sm:py-32" id="unduh">
      <div className="hero-glow absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div className="absolute -bottom-36 -right-20 -z-10 h-96 w-96 rounded-full border border-lime/10 shadow-[0_0_0_45px_rgba(197,226,139,.025),0_0_0_90px_rgba(197,226,139,.02)]" aria-hidden="true" />
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-9 border-t border-white/15 pt-10 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-3xl">
            <p className="mb-5 flex items-center gap-2 font-label text-[10px] font-bold uppercase tracking-[.2em] text-lime">
              <LeafIcon size={16} /> Mulai dari yang ada di rumah
            </p>
            <h2 className="font-display text-[clamp(3.2rem,7vw,6.8rem)] font-medium leading-[.95] tracking-[-.06em]">
              Satu setoran<br /><em className="font-normal text-lime">berarti.</em>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-white/65">Unduh aplikasi RESIK Nasabah untuk mulai mencatat setoran dan memantau saldo.</p>
          </div>
          <a className="button-wipe group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-lime px-6 text-sm font-bold text-forest-deep transition hover:-translate-y-0.5 hover:shadow-glow active:scale-[.98] sm:w-auto" href={apkUrl} download="RESIK-Nasabah.apk">
            <DownloadIcon />
            Unduh untuk Android
            <ArrowIcon className="transition-transform group-hover:translate-x-1.5" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
