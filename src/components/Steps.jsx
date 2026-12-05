import Reveal from "./Reveal.jsx";

const steps = [
  { title: "Pilah", description: "Pisahkan sampah yang bisa disetor dari rumah.", note: "Di rumah" },
  { title: "Catat", description: "Masukkan jenis dan berat, lalu unggah foto timbang.", note: "Di aplikasi" },
  { title: "Tunggu verifikasi", description: "Pengelola memeriksa setoran sebelum saldo diperbarui.", note: "Di bank sampah" },
  { title: "Pantau dan tukar", description: "Cek saldo dan riwayat, lalu ajukan penukaran sesuai ketentuan.", note: "Kapan saja" }
];

export default function Steps() {
  return (
    <section className="relative overflow-hidden bg-[#e9eddf] py-24 sm:py-32" id="cara-kerja">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="mb-4 font-label text-[10px] font-bold uppercase tracking-[.2em] text-clay">Dari pilah ke saldo</p>
            <h2 className="font-display text-[clamp(2.8rem,6vw,5.2rem)] font-medium leading-[.98] tracking-[-.06em]">
              Nggak harus<br /><em className="font-normal text-leaf">rumit.</em>
            </h2>
          </Reveal>
          <Reveal delay={100} className="max-w-sm text-base leading-7 text-ink/70">
            Empat langkah sederhana. Pengelola tetap memeriksa setiap setoran sebelum saldo diperbarui.
          </Reveal>
        </div>

        <div className="relative mx-auto max-w-5xl">
          <div className="absolute bottom-8 left-[21px] top-8 w-px bg-forest/15 md:left-1/2" aria-hidden="true" />
          <div className="space-y-7 sm:space-y-10">
            {steps.map((step, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div className="relative grid grid-cols-[44px_1fr] items-start gap-x-4 md:grid-cols-[1fr_64px_1fr] md:gap-x-6" key={step.title}>
                  <Reveal
                    as="article"
                    delay={index * 90}
                    className={`col-start-2 row-start-1 max-w-md pt-1 md:col-span-1 ${isLeft ? "md:col-start-1 md:justify-self-end md:text-right" : "md:col-start-3 md:text-left"}`}
                  >
                    <p className="mb-2 font-label text-[9px] font-bold uppercase tracking-[.18em] text-leaf">{step.note}</p>
                    <h3 className="font-display text-2xl font-medium tracking-[-.03em] text-forest sm:text-3xl">{step.title}</h3>
                    <p className="mt-2 text-base leading-7 text-ink/65">{step.description}</p>
                  </Reveal>
                  <span className="relative z-10 col-start-1 row-start-1 grid h-11 w-11 place-items-center rounded-full border border-forest/20 bg-[#e9eddf] font-label text-[10px] font-bold text-forest md:col-start-2 md:mx-auto">
                    0{index + 1}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
