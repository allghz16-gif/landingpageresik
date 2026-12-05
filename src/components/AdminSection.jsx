import { adminOverview, adminRecords } from "../content.js";
import Reveal from "./Reveal.jsx";
import { ArrowIcon } from "./Icons.jsx";

export default function AdminSection() {
  return (
    <section className="relative overflow-hidden bg-[#f0efe7] py-20 sm:py-28 lg:py-32" id="pengelola">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:px-12">
        <Reveal className="max-w-xl">
          <p className="mb-5 font-label text-[10px] font-bold uppercase tracking-[.2em] text-clay">Untuk pengelola</p>
          <h2 className="font-display text-[clamp(2.8rem,8vw,5.3rem)] font-medium leading-[.92] tracking-[-.06em]">
            Lebih rapi<br />sampai ke <em className="font-normal text-leaf">rekap.</em>
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-ink/70">Data nasabah, pemeriksaan setoran, dan rekap aktivitas bank sampah dalam satu dashboard web.</p>
          <a className="group mt-6 inline-flex min-h-11 items-center gap-3 border-b border-forest/30 pb-2 text-sm font-semibold text-forest transition hover:border-clay hover:text-clay active:text-leaf" href="#faq">
            Kenali fitur pengelola <ArrowIcon className="transition-transform group-hover:translate-x-1.5" />
          </a>
        </Reveal>

        <Reveal delay={120} className="relative min-w-0">
          <div className="absolute -left-2 -top-2 h-full w-full rotate-[1.5deg] rounded-[2rem] bg-[#dce4d1] sm:-left-4 sm:-top-4" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[1.5rem] border border-forest/10 bg-[#fffdf7] shadow-card sm:rounded-[1.8rem]">
            <div className="flex items-center justify-between border-b border-forest/10 px-4 py-4 sm:px-7">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-forest font-label text-xs font-bold text-lime">R</span>
                <div className="min-w-0">
                  <p className="font-label text-xs font-bold">RESIK / Pengelola</p>
                  <p className="mt-1 truncate text-[10px] text-stone-500">{adminOverview.bankName}</p>
                </div>
              </div>
              <span className="ml-2 flex shrink-0 items-center gap-1.5 rounded-full bg-[#e8f0df] px-2.5 py-1.5 text-[9px] font-semibold text-leaf">
                <span className="h-1.5 w-1.5 rounded-full bg-leaf" /> Aktif
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 p-4 sm:gap-4 sm:p-7">
              <div className="rounded-2xl bg-[#e9eddf] p-4 sm:p-5">
                <p className="font-label text-[9px] font-semibold uppercase tracking-[.1em] text-ink/70">Nasabah</p>
                <p className="mt-2 font-display text-3xl leading-none text-forest">{adminOverview.registeredCustomers}</p>
                <p className="mt-2 text-[10px] text-stone-500">Terdaftar</p>
              </div>
              <div className="rounded-2xl bg-[#f6e8dc] p-4 sm:p-5">
                <p className="font-label text-[9px] font-semibold uppercase tracking-[.1em] text-ink/70">Setoran bulan ini</p>
                <p className="mt-2 font-display text-3xl leading-none text-forest">{adminOverview.monthlyDeposits}</p>
                <p className="mt-2 text-[10px] text-stone-500">Perlu diperiksa: {adminOverview.pendingDeposits}</p>
              </div>
            </div>
            <div className="px-4 pb-4 sm:px-7 sm:pb-7">
              <div className="overflow-hidden rounded-xl border border-forest/10">
                <div className="grid grid-cols-[minmax(0,1.3fr)_auto] items-center gap-2 bg-forest/[.04] px-3 py-3 font-label text-[9px] font-bold uppercase tracking-[.1em] text-ink/70 sm:grid-cols-[minmax(0,1.3fr)_minmax(5rem,.8fr)_auto] sm:px-4">
                  <span>Nasabah & setoran</span><span className="hidden sm:block">Tanggal</span><span>Status</span>
                </div>
                <div className="divide-y divide-forest/10">
                  {adminRecords.map((record) => (
                    <div className="grid grid-cols-[minmax(0,1.3fr)_auto] items-center gap-2 px-3 py-3 sm:grid-cols-[minmax(0,1.3fr)_minmax(5rem,.8fr)_auto] sm:px-4" key={record.name}>
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-semibold">{record.name}</p>
                        <p className="mt-1 truncate text-[10px] text-stone-500">{record.material} · {record.date}</p>
                      </div>
                      <span className="hidden text-[10px] text-stone-500 sm:block">{record.date}</span>
                      <span className={`rounded-full px-2 py-1.5 text-[8px] font-bold ${record.status === "Terverifikasi" ? "bg-[#e8f0df] text-leaf" : "bg-[#f6e8dc] text-clay"}`}>{record.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
