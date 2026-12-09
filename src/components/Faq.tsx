import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

export const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#060A11] py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
            <span className="font-mono-tech text-xs font-medium tracking-[0.22em] text-sky-300/90 uppercase">
              05 // PREGUNTAS FRECUENTES
            </span>
          </div>
          <h2 className="font-display text-3xl leading-[1.06] font-semibold tracking-[-0.04em] text-white sm:text-5xl">
            Respuestas claras antes de despegar.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Todo lo que necesitas saber sobre nuestro proceso, tiempos, desarrollos
            a medida, Inteligencia Artificial y tecnología NFC.
          </p>
        </div>

        {/* Kinetic Liquid Glass Accordion */}
        <div className="flex flex-col gap-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`group liquid-glass overflow-hidden rounded-[24px] transition-colors duration-400 ${
                  isOpen ? 'bg-white/[0.065]' : ''
                }`}
              >
                {/* Orbital Ink Line drawing left-to-right on hover or open */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-5 rounded-[24px] px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 sm:px-7 sm:py-6"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono-tech text-xs text-sky-400/85">
                      {item.number}
                    </span>
                    <span className="font-display text-base font-medium tracking-[-0.02em] text-white sm:text-lg">
                      {item.question}
                    </span>
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? 'rotate-45 border-sky-400/60 bg-sky-400/20 text-sky-300'
                        : 'border-white/15 bg-white/[0.04] text-zinc-300 group-hover:border-sky-400/40 group-hover:text-white'
                    }`}
                  >
                    <Plus className="h-4 w-4" strokeWidth={1.25} />
                  </span>
                </button>

                {/* Smooth GPU-friendly CSS Grid accordion panel */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 pt-0 text-sm leading-relaxed text-zinc-400 sm:px-7 sm:pb-7 sm:pl-16 sm:text-[15px]">
                      <div className="mb-4 h-px w-full bg-gradient-to-r from-sky-400/35 via-white/10 to-transparent" />
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
