import { useState } from "react";
import { deposits } from "../content.js";
import Reveal from "./Reveal.jsx";
import { ArrowIcon, BottleIcon, ReceiptIcon, WalletIcon } from "./Icons.jsx";

function DepositJournal() {
  const [selected, setSelected] = useState(0);
  const deposit = deposits[selected];

  return (
    <Reveal as="article" delay={90} className="relative col-span-12 overflow-hidden rounded-[2rem] bg-forest p-6 text-white shadow-card sm:p-9 lg:col-span-5">
      <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border border-lime/15" aria-hidden="true" />
      <div className="relative flex items-center justify-between">
        <p className="font-label text-[9px] font-bold uppercase tracking-[.18em] text-lime">Riwayat setoran</p>
        <WalletIcon className="text-lime" />
      </div>
      <h3 className="relative mt-6 font-display text-2xl font-medium">Setiap kilo, ada catatannya.</h3>
      <div className="relative mt-5 grid grid-cols-3 gap-2" role="group" aria-label="Pilih setoran">
        {deposits.map((item, index) => (
          <button
            aria-pressed={selected === index}
            className={`min-h-11 rounded-xl border px-2 text-[11px] font-semibold transition active:scale-95 ${selected === index ? "border-lime bg-lime text-forest-deep" : "border-white/20 text-white/75 hover:bg-white/10"}`}
            key={item.type}
            onClick={() => setSelected(index)}
            type="button"
          >
            {item.type}
          </button>
        ))}
      </div>
      <div className="relative mt-4 rounded-2xl border border-white/15 bg-white/[.08] p-5 backdrop-blur">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] text-white/70">{deposit.date}</p>
            <p className="mt-1 font-display text-2xl">{deposit.type}</p>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime/15 text-lime"><BottleIcon size={20} /></span>
        </div>
        <div className="mt-4 flex items-end justify-between border-t border-white/15 pt-3">
          <div><p className="text-[10px] text-white/70">Berat setoran</p><p className="mt-1 text-base font-semibold">{deposit.weight}</p></div>
          <div className="text-right"><p className="text-[10px] text-white/70">Nilai masuk</p><p className="mt-1 text-base font-semibold text-lime">{deposit.amount}</p></div>
        </div>
      </div>
      <p className="relative mt-3 text-xs text-white/60">Pilih catatan untuk melihat detail setoran.</p>
    </Reveal>
  );
}

export default function BentoFeatures() {
  return (
    <section className="bg-cream py-20 sm:py-28 lg:py-32" id="fitur">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 grid gap-5 md:mb-12 md:grid-cols-[1fr_.65fr] md:items-end">
          <Reveal className="max-w-2xl">
            <p className="mb-4 font-label text-[10px] font-bold uppercase tracking-[.2em] text-clay">Di dalam RESIK</p>
            <h2 className="font-display text-[clamp(2.8rem,8vw,5.3rem)] font-medium leading-[.94] tracking-[-.06em]">
              Catat. Pantau.<br /><em className="font-normal text-leaf">Tukar.</em>
            </h2>
          </Reveal>
          <Reveal delay={100} className="max-w-md text-base leading-7 text-ink/70">
            Setoran dan saldo tersimpan rapi, jadi kamu nggak perlu menebak-nebak lagi.
          </Reveal>
        </div>

        <div className="grid grid-cols-12 gap-4 sm:gap-5">
          <Reveal as="article" className="group relative col-span-12 overflow-hidden rounded-[2rem] border border-forest/10 bg-[#fffdf7] p-6 transition duration-500 hover:-translate-y-1 hover:shadow-card active:translate-y-0 sm:p-9 lg:col-span-7">
            <div className="grid h-full gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <div className="max-w-md">
                <p className="font-label text-[9px] font-bold uppercase tracking-[.18em] text-clay">Setor sampah</p>
                <h3 className="mt-4 font-display text-3xl font-medium leading-tight tracking-[-.04em] sm:text-4xl">Timbang. Catat.<br />Setoran tersimpan.</h3>
                <p className="mt-4 max-w-sm text-base leading-7 text-ink/65">Pilih jenis dan berat sampah, lampirkan foto timbang, lalu kirim ke pengelola untuk diperiksa.</p>
              </div>
              <div className="relative flex h-32 w-32 items-center justify-center justify-self-end text-leaf sm:h-40 sm:w-40">
                <span className="absolute inset-2 rotate-[-8deg] rounded-[42%_58%_61%_39%/43%_44%_56%_57%] bg-[#e6ead9]" />
                <BottleIcon className="relative -rotate-6 transition-transform duration-500 group-hover:rotate-0" size={76} strokeWidth={1.1} />
                <span className="absolute bottom-1 right-0 rotate-3 rounded-full bg-white px-3 py-2 font-label text-[8px] font-bold uppercase tracking-[.12em] text-leaf shadow-sm">Foto timbang</span>
              </div>
            </div>
          </Reveal>

          <DepositJournal />

          <Reveal as="article" delay={60} className="relative col-span-12 overflow-hidden rounded-[2rem] bg-[#dfe8d6] p-6 sm:p-9 lg:col-span-5">
            <p className="font-label text-[9px] font-bold uppercase tracking-[.18em] text-leaf">Riwayat</p>
            <h3 className="mt-4 font-display text-2xl font-medium tracking-[-.03em]">Nggak perlu mengingat semuanya.</h3>
            <p className="mt-3 text-base leading-7 text-ink/65">Cek setoran yang sedang ditinjau dan penukaran saldo dari satu daftar.</p>
            <div className="mt-6 space-y-3 rounded-2xl border border-forest/10 bg-white/70 p-4">
              <div className="flex items-center gap-3 border-b border-forest/10 pb-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f7e9df] text-clay"><ReceiptIcon size={17} /></span>
                <span className="min-w-0 flex-1 text-xs font-semibold">Plastik · 2,4 kg<small className="mt-1 block font-normal text-stone-500">02 Des 2026</small></span>
                <span className="shrink-0 rounded-full bg-[#e8f0df] px-2 py-1 text-[9px] font-bold text-leaf">Masuk</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e7eddf] text-leaf"><WalletIcon size={17} /></span>
                <span className="min-w-0 flex-1 text-xs font-semibold">Penukaran saldo<small className="mt-1 block font-normal text-stone-500">28 Nov 2026 · Rp 50.000</small></span>
                <ArrowIcon className="shrink-0 text-leaf" size={15} />
              </div>
            </div>
          </Reveal>

          <Reveal as="article" delay={140} className="group col-span-12 overflow-hidden rounded-[2rem] border border-forest/10 bg-[#f3e8d9] p-6 transition duration-500 hover:-translate-y-1 hover:shadow-card active:translate-y-0 sm:p-9 lg:col-span-7">
            <div className="grid gap-6 sm:grid-cols-[1fr_.8fr] sm:items-center">
              <div className="max-w-md">
                <p className="font-label text-[9px] font-bold uppercase tracking-[.18em] text-clay">Tukar saldo</p>
                <h3 className="mt-4 font-display text-3xl font-medium tracking-[-.04em] sm:text-4xl">Hasil pilahmu,<br /><em className="text-leaf">bisa dimanfaatkan.</em></h3>
                <p className="mt-4 text-base leading-7 text-ink/65">Ajukan penukaran melalui pilihan yang tersedia, kemudian pantau statusnya dari aplikasi.</p>
              </div>
              <div className="relative mx-auto w-full max-w-[250px] rotate-[2deg] rounded-2xl border border-forest/10 bg-[#fffdf7] p-5 shadow-[0_14px_35px_rgba(11,41,29,.1)] transition-transform duration-500 group-hover:rotate-0 active:rotate-0">
                <div className="flex items-center justify-between border-b border-dashed border-stone-300 pb-4">
                  <span className="font-label text-[9px] font-bold uppercase tracking-[.14em]">Penukaran saldo</span>
                  <WalletIcon className="text-leaf" size={18} />
                </div>
                <p className="mt-4 text-xs text-stone-500">Pengajuan terakhir · 28 Nov</p>
                <p className="mt-1 font-display text-xl">Rp 50.000</p>
                <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-leaf">
                  <span className="h-2 w-2 rounded-full bg-leaf" /> Selesai
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
