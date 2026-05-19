"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "./Lightbox";

const images = Array.from({ length: 10 }, (_, i) => `/img/${i + 1}.jpg`);

export default function Gallery() {

  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => setIndex(i);
  const close = () => setIndex(null);

  const next = () => {
    if (index === null) return;
    setIndex((index + 1) % images.length);
  };

  const prev = () => {
    if (index === null) return;
    setIndex((index - 1 + images.length) % images.length);
  };

  return (
    <div className="bg-neutral-950 text-white">

      {/* HERO */}
      <section className="relative h-[90vh] flex items-center justify-center text-center overflow-hidden">

        <Image
          src="/img/1.jpg"
          alt="Hero"
          fill
          priority
          className="object-cover opacity-20 scale-105"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 px-6">

          <p className="uppercase tracking-[0.35em] text-sm text-neutral-500 mb-6">
            VIEW/FINDER #01
          </p>

          <h1 className="text-5xl md:text-7xl font-semibold tracking-[0.08em]">
            IN THE SMOKE
          </h1>

          <p className="mt-6 text-neutral-300 text-sm md:text-base">
            A tribute to Stephan Vanfleteren
          </p>

          <p className="text-neutral-500 text-sm mt-1">
            by Menno Coolen
          </p>

          <p className="text-neutral-400 mt-10 text-lg max-w-2xl leading-relaxed mx-auto">
            Een fotografische reeks over collectiviteit, sfeer en identiteit
            binnen het supportersvak. Rook, licht en beweging vervagen de grens
            tussen individu en massa.
          </p>

        </div>

      </section>

      {/* QUOTE SECTION */}
      <section className="py-40 px-6 text-center border-t border-white/5 border-b border-white/5">

        <p className="text-3xl md:text-5xl font-light max-w-4xl mx-auto leading-relaxed text-neutral-200">
          “Supporters verdwijnen in rook,
          vlaggen en licht.”
        </p>

      </section>

      {/* GALLERY */}
      <section className="mx-auto max-w-7xl px-8 py-32 columns-1 sm:columns-2 lg:columns-3 gap-6">

        {images.map((src, i) => (
          <div
            key={src}
            onClick={() => open(i)}
            className="relative mb-6 break-inside-avoid group cursor-pointer animate-fade"
          >

            <Image
              src={src}
              alt={`Foto ${i + 1}`}
              width={900}
              height={900}
              className="rounded-xl transition duration-700 group-hover:opacity-80"
            />

            <div className="pointer-events-none absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center rounded-xl">

              <span className="tracking-[0.25em] uppercase text-sm text-neutral-200">
                Open
              </span>

            </div>

          </div>
        ))}

      </section>

      {/* EXTRA SPACING */}
      <div className="h-32" />

      {/* LIGHTBOX */}
      {index !== null && (
        <Lightbox
          images={images}
          index={index}
          onClose={close}
          onNext={next}
          onPrev={prev}
        />
      )}

    </div>
  );
}