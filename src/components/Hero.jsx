import logoUrl from "../../assets/resik-mark.png";
import apkUrl from "../../app-release.apk?url";
import { deposits } from "../content.js";
import { ArrowIcon, BottleIcon, DownloadIcon, HomeIcon, LeafIcon, ReceiptIcon, WalletIcon } from "./Icons.jsx";

function PhoneScreen() {
  return (
    <div className="phone-shell relative w-[min(70vw,16rem)] rotate-[-3deg] rounded-[2.4rem] border border-white/50 bg-gradient-to-br from-white/45 to-white/10 p-2 shadow-[0_30px_75px_rgba(0,0,0,.32)] backdrop-blur-xl sm:w-[17rem]">
      <div className="min-h-[25rem] overflow-hidden rounded-[1.95rem] bg-[#f7f6ef] px-4 pb-4 pt-3 text-ink sm:min-h-[27rem] sm:px-5 sm:pb-5 sm:pt-4">
        <div className="mb-4 flex items-center justify-between text-[9px] font-bold">
          <span>9:41</span>
          <span className="flex items-center gap-1" aria-label="Sinyal penuh">
            <span className="h-1 w-1 rounded-full bg-current" />
            <span className="h-1 w-1 rounded-full bg-current" />
            <span className="h-1 w-1 rounded-full bg-current" />
            <span className="ml-0.5 h-2 w-3 rounded-sm border border-current p-px"><span className="block h-full w-2/3 rounded-[1px] bg-current" /></span>
          </span>
        </div>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 font-label text-xs font-extrabold tracking-[.12em]">
            <img src={logoUrl} alt="" width="26" height="26" className="h-[26px] w-[26px] rounded-lg" /> RESIK
          </div>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#e6eddb] text-[10px] font-bold text-leaf">N</span>
        </div>
        <p className="mb-1 text-[10px] text-stone-500">Selamat pagi,</p>
        <p className="mb-4 font-label text-base font-bold">Nia Rahma</p>
        <div className="rounded-2xl bg-forest p-4 text-white">
          <div className="flex items-center justify-between">
            <p className="text-[9px] text-white/65">Saldo tersedia</p>
            <WalletIcon size={16} className="text-lime" />
          </div>
          <p className="mb-3 mt-1 font-display text-2xl font-semibold tracking-tight">Rp 184.500</p>
          <div className="h-px bg-white/20" />
          <p className="mt-2 text-[9px] text-white/70">Diperbarui 02 Des 2026</p>
        </div>
        <div className="mb-1 mt-4 flex justify-between text-[10px] font-bold">
          <span>Setoran terakhir</span>
          <span className="text-leaf">Riwayat</span>
        </div>
        <div className="flex items-center gap-2.5 border-b border-stone-200 py-3">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#e7efdf] text-leaf"><BottleIcon size={16} /></span>
          <span className="min-w-0 flex-1 text-[9px] font-bold">Plastik · 2,4 kg<small className="mt-1 block font-normal text-stone-500">02 Des · + Rp 12.000</small></span>
          <span className="shrink-0 rounded-full bg-[#e8f0df] px-2 py-1 text-[8px] font-bold text-leaf">Masuk</span>
        </div>
        <div className="mt-3 flex justify-around text-[8px] text-stone-500">
          <span className="flex flex-col items-center gap-1 font-bold text-leaf"><HomeIcon size={12} />Beranda</span>
          <span className="flex flex-col items-center gap-1"><BottleIcon size={12} />Setor</span>
          <span className="flex flex-col items-center gap-1"><ReceiptIcon size={12} />Riwayat</span>
        </div>
      </div>
    </div>
  );
}

function ReceiptCard() {
  const recent = deposits[1];
  return (
    <div className="absolute bottom-5 right-0 z-20 w-40 rotate-[4deg] rounded-[1.4rem] border border-white/70 bg-[#fffdf7] p-3.5 text-ink shadow-[0_16px_44px_rgba(0,0,0,.22)] sm:bottom-7 sm:right-1 sm:w-48 sm:p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-label text-[8px] font-bold uppercase tracking-[.14em]">Catatan setor</span>
        <ReceiptIcon className="text-leaf" size={16} />
      </div>
      <p className="font-display text-lg leading-tight">{recent.type}</p>
      <p className="mt-1 text-[10px] text-stone-500">{recent.weight} · {recent.date}</p>
      <div className="mt-3 flex items-center justify-between border-t border-stone-200 pt-2">
        <span className="text-[9px] text-stone-500">Nilai setoran</span>
        <span className="text-[10px] font-bold text-forest">{recent.amount}</span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero-glow relative isolate overflow-hidden bg-forest text-white" id="beranda">
      <div className="aurora absolute -right-36 top-24 -z-10 h-80 w-80 rounded-full bg-lime/20" aria-hidden="true" />
      <div className="absolute -left-48 bottom-[-18rem] -z-10 h-[34rem] w-[34rem] rounded-full bg-leaf/20 blur-[70px] max-sm:blur-[28px]" aria-hidden="true" />
      <div className="absolute -right-40 top-28 -z-10 h-[34rem] w-[34rem] rounded-full border border-lime/10 shadow-[0_0_0_70px_rgba(197,226,139,.025),0_0_0_140px_rgba(197,226,139,.018)]" aria-hidden="true" />

      <div className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-4 px-5 pb-8 pt-20 sm:gap-10 sm:px-8 sm:pb-20 sm:pt-32 lg:grid-cols-[1.03fr_.97fr] lg:gap-12 lg:px-12 lg:pb-24 lg:pt-36">
        <div className="relative z-10 max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-3 font-label text-[9px] font-bold uppercase tracking-[.19em] text-lime sm:mb-7 sm:text-[10px]">
            <span className="h-px w-8 bg-lime/70" />
            Pilah dari rumah, mulai dari yang dekat
          </p>
          <h1 className="font-display text-[clamp(3rem,10.5vw,7.8rem)] font-medium leading-[.9] tracking-[-.065em] sm:text-[clamp(4rem,9vw,7.8rem)]">
            <span className="hero-line block">Sampahmu</span>
            <span className="hero-line block">punya <em className="hand-underline font-normal text-lime">nilai.</em></span>
          </h1>
          <p className="mt-4 max-w-lg text-base leading-6 text-white/75 sm:mt-8 sm:leading-8">
            Botol bekas di dapur itu bukan sampah. Pilah di rumah, setor, lalu lihat saldo bertambah setiap setoran terverifikasi.
          </p>
          <div className="mt-5 flex flex-col gap-1 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <a className="button-wipe group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-lime px-6 text-sm font-bold text-forest-deep shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:shadow-glow active:scale-[.98] sm:w-auto" href={apkUrl} download="RESIK-Nasabah.apk">
              <DownloadIcon size={18} />
              Unduh aplikasi RESIK
              <ArrowIcon className="transition-transform group-hover:translate-x-1.5" size={17} />
            </a>
            <a className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold text-white/80 transition hover:text-white active:text-lime sm:min-h-14" href="#cara-kerja">
              Lihat cara kerja <ArrowIcon className="transition-transform group-hover:translate-x-1" size={16} />
            </a>
          </div>
          <p className="mt-3 flex items-center justify-center gap-2 text-[11px] text-white/65 sm:mt-5 sm:justify-start sm:text-xs">
            <span className="grid h-6 w-6 place-items-center rounded-full border border-white/15"><DownloadIcon size={12} /></span>
            Untuk Android <span className="text-lime/60">·</span> APK resmi <span className="text-lime/60">·</span> 54 MB
          </p>
        </div>

        <div className="relative mx-auto flex min-h-[18rem] w-full max-w-[25rem] items-center justify-center sm:min-h-[29rem] lg:min-h-[35rem]" role="group" aria-label="Tampilan aplikasi RESIK">
          <div className="absolute inset-x-7 bottom-5 top-6 rounded-[45%_45%_34%_34%] border border-white/10 bg-white/[.035] sm:inset-x-8 sm:bottom-8 sm:top-8" />
          <div className="absolute right-[5%] top-[6%] grid h-[4.8rem] w-[4.8rem] rotate-[-10deg] place-items-center rounded-full border border-dashed border-lime/35 bg-forest/60 text-center font-label text-[8px] font-semibold uppercase leading-4 tracking-[.12em] text-lime sm:right-[8%] sm:top-[8%] sm:h-28 sm:w-28 sm:text-[9px]">
            Pilah ·<br />setor ·<br />tukar
          </div>
          <svg className="absolute left-[5%] top-[13%] h-16 w-16 text-lime/65 sm:left-[7%] sm:top-[15%] sm:h-24 sm:w-24" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <path className="scribble-line" d="M7 78C32 19 70 13 89 28M74 17l16 11-16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="hero-phone-positioner relative z-10 -translate-x-3 animate-float max-sm:absolute max-sm:left-1/2 max-sm:top-1/2 sm:-translate-x-5">
            <PhoneScreen />
          </div>
          <ReceiptCard />
          <LeafIcon className="absolute bottom-[13%] right-[8%] animate-float text-lime/50" size={30} />
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-7 rounded-t-[55%] bg-cream sm:h-9" />
    </section>
  );
}
