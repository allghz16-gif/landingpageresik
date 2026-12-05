import { useState } from "react";
import Reveal from "./Reveal.jsx";

const questions = [
  {
    question: "RESIK itu apa?",
    answer: "RESIK menghubungkan nasabah dengan bank sampah. Kamu bisa mencatat setoran, memantau saldo, melihat riwayat, dan mengajukan penukaran dari aplikasi."
  },
  {
    question: "Gimana cara mulai setor?",
    answer: "Pilah sampah di rumah, pilih jenisnya di aplikasi, masukkan berat, lalu kirim catatan setoran beserta foto timbang untuk diperiksa pengelola."
  },
  {
    question: "Kapan saldo masuk?",
    answer: "Saldo diperbarui setelah pengelola memeriksa dan menyetujui setoran. Statusnya bisa kamu lihat dari aplikasi."
  },
  {
    question: "Jenis sampah dan nilainya ditentukan siapa?",
    answer: "Jenis yang diterima, nilai per kilogram, dan jadwal setoran mengikuti ketentuan bank sampah yang kamu pilih."
  },
  {
    question: "Bisa dipakai pengelola bank sampah?",
    answer: "Bisa. Pengelola memakai dashboard web untuk melihat data nasabah, memeriksa setoran, dan merapikan rekap aktivitas."
  }
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative overflow-hidden bg-cream py-20 sm:py-28 lg:py-32" id="faq">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:px-12">
        <Reveal className="max-w-lg">
          <p className="mb-5 font-label text-[10px] font-bold uppercase tracking-[.2em] text-clay">Sebelum mulai</p>
          <h2 className="font-display text-[clamp(3rem,9vw,5.8rem)] font-medium leading-[.92] tracking-[-.06em]">
            Yang sering<br />ditanyain.
          </h2>
          <p className="mt-5 max-w-sm text-base leading-7 text-ink/70">Jawaban singkat supaya kamu tahu apa yang terjadi setelah sampah dipilah.</p>
        </Reveal>

        <div className="border-t border-forest/15">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index + 1}`;
            return (
              <Reveal as="article" delay={index * 55} className="border-b border-forest/15" key={item.question}>
                <h3>
                  <button
                    id={`faq-question-${index + 1}`}
                    aria-controls={answerId}
                    aria-expanded={isOpen}
                    className="flex min-h-[4.5rem] w-full items-center justify-between gap-5 py-5 text-left font-display text-xl leading-snug text-forest transition hover:text-leaf active:text-leaf sm:min-h-20 sm:text-2xl"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    type="button"
                  >
                    <span className="min-w-0 flex-1">{item.question}</span>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-forest/15 font-sans text-lg" aria-hidden="true">
                      <span className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
                    </span>
                  </button>
                </h3>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  id={answerId}
                  role="region"
                  aria-labelledby={`faq-question-${index + 1}`}
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                >
                  <p className="overflow-hidden pb-6 pr-10 text-base leading-7 text-ink/70">{item.answer}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
