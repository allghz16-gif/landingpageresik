import Reveal from "./Reveal.jsx";

export default function ProblemSolution() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-32" id="cerita">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal delay={100} className="mx-auto max-w-6xl">
          <p className="mb-5 font-label text-[10px] font-bold uppercase tracking-[.2em] text-leaf">Hal kecil, sering terlewat</p>
          <h2 className="font-display text-[clamp(2.7rem,6.2vw,5.8rem)] font-medium leading-[1.02] tracking-[-.055em]">
            Botol bekas di dapur bukan cuma <em className="font-normal text-leaf">sampah.</em>
          </h2>
          <div className="mt-8 grid gap-5 border-t border-forest/15 pt-5 sm:grid-cols-[1.2fr_.8fr] sm:gap-12">
            <p className="max-w-md text-base leading-7 text-ink/70">Kalau sudah dipilah, setoran bisa dicatat dan nilainya dapat kamu pantau setelah diverifikasi pengelola.</p>
            <p className="flex max-w-sm items-start gap-3 text-base font-semibold leading-7 text-forest">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-clay" />
              RESIK membantu tiap setoran punya catatan yang jelas.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
