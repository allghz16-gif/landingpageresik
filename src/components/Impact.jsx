import { useEffect, useRef, useState } from "react";
import { impactMetrics } from "../content.js";
import Reveal from "./Reveal.jsx";

function CountUp({ value }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!ref.current) return undefined;
    const element = ref.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      setCount(value);
      return undefined;
    }

    let frameId;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const start = performance.now();
      const duration = 1100;
      const animate = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - progress) ** 4;
        setCount(Math.round(value * eased));
        if (progress < 1) frameId = requestAnimationFrame(animate);
      };
      frameId = requestAnimationFrame(animate);
      observer.disconnect();
    }, { threshold: 0.4 });

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [value]);

  return <span ref={ref}>{new Intl.NumberFormat("id-ID").format(count)}</span>;
}

export default function Impact() {
  return (
    <section className="relative overflow-hidden bg-forest-deep py-20 text-white sm:py-28 lg:py-32" id="dampak">
      <div className="absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full border border-lime/10 shadow-[0_0_0_55px_rgba(197,226,139,.025),0_0_0_110px_rgba(197,226,139,.02)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end lg:gap-12">
          <Reveal>
            <p className="mb-5 font-label text-[10px] font-bold uppercase tracking-[.2em] text-lime">Pilah lebih terarah</p>
            <h2 className="font-display text-[clamp(3rem,9vw,5.8rem)] font-medium leading-[.92] tracking-[-.06em]">
              Sedikit demi<br />sedikit, jadi <em className="font-normal text-lime">berarti.</em>
            </h2>
          </Reveal>
          <Reveal delay={100} className="max-w-lg text-base leading-7 text-white/70">
            Dari memilah di rumah sampai menukar saldo, RESIK menjaga tiap langkah tetap jelas.
          </Reveal>
        </div>

        <div className="mt-12 grid border-t border-white/15 sm:mt-16 sm:grid-cols-3">
          {impactMetrics.map((metric, index) => (
            <Reveal as="article" delay={index * 100} className="flex items-start gap-4 border-b border-white/15 py-6 sm:border-b-0 sm:border-r sm:px-6 sm:py-8 sm:first:pl-0 sm:last:border-r-0" key={metric.label}>
              <p className="font-display text-[clamp(3.2rem,10vw,5rem)] leading-none tracking-[-.06em] text-lime">
                <CountUp value={metric.value} />
              </p>
              <p className="max-w-[12rem] pt-2 font-label text-[10px] font-semibold uppercase leading-5 tracking-[.12em] text-white/60">{metric.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
