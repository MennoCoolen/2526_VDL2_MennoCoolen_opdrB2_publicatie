import Image from "next/image";

export default function ContextPage() {
  return (
    <main className="bg-neutral-950 text-white">

      {/* HERO */}
      <section className="relative h-[70vh] flex items-center justify-center text-center overflow-hidden">

        <Image
          src="/img/3.jpg"
          alt="Context Hero"
          fill
          className="object-cover opacity-20"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 px-6">

          <p className="uppercase tracking-[0.35em] text-sm text-neutral-500 mb-6">
            CONTEXT / MAKING OF
          </p>

          <h1 className="text-5xl md:text-7xl font-semibold tracking-[0.08em]">
            IN THE SMOKE
          </h1>

        </div>

      </section>

      {/* INTRO */}
      <section className="max-w-4xl mx-auto px-6 py-32">

        <p className="text-2xl md:text-4xl leading-relaxed text-neutral-200">
          Supporters verdwijnen in rook, vlaggen en licht.
        </p>

        <div className="mt-16 space-y-10 text-neutral-400 text-lg leading-relaxed">

          <p>
            Deze reeks onderzoekt collectiviteit, sfeer en identiteit
            binnen het stadion. Door middel van zwart-witfotografie
            wordt de nadruk gelegd op contrast, silhouetten en emotie.
          </p>

          <p>
            Naarmate de reeks vordert, verdwijnt de zichtbaarheid
            en neemt de sfeer het over. Rook, licht en beweging
            vervagen de grens tussen individu en massa.
          </p>

          <p>
            Geïnspireerd door de documentaire beeldtaal van
            Stephan Vanfleteren focust het project niet op de
            wedstrijd zelf, maar op de energie van het supportersvak.
          </p>

        </div>

      </section>

      {/* MEDIAFEIT */}
      <section className="border-t border-white/10 border-b border-white/10 py-32 px-6">

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-start">

          <div>

            <p className="uppercase tracking-[0.3em] text-sm text-neutral-500 mb-6">
              Mediafeit
            </p>

            <h2 className="text-3xl md:text-6xl leading-tight font-light">
              “We willen stadions
              niet in kloosters
              veranderen”
            </h2>

          </div>

          <div className="text-neutral-400 leading-relaxed text-lg">

            <p>
              Er komt een testproject om gecontroleerd gebruik
              van vuurwerk in het voetbal toe te staan.
            </p>

            <p className="mt-6 text-sm text-neutral-600">
              Nieuwsblad, 4 februari 2026
            </p>

            <a
              href="https://www.nieuwsblad.be/sport/voetbal/er-komt-een-testproject-om-gecontroleerd-gebruik-van-vuurwerk-in-het-voetbal-toe-te-staan-wet-wordt-strenger-maar-we-willen-stadions-niet-in-kloosters-veranderen/128812017.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 text-sm text-neutral-500 hover:text-white transition"
            >
              Lees het volledige artikel →
            </a>

          </div>

        </div>

      </section>

      {/* MAKING OF */}
      <section className="max-w-6xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-16 items-center">

        <div className="relative aspect-[4/5]">

          <Image
            src="/img/5.jpg"
            alt="Making of"
            fill
            className="object-cover rounded-xl"
          />

        </div>

        <div>

          <p className="uppercase tracking-[0.3em] text-sm text-neutral-500 mb-6">
            The Making Of
          </p>

          <h2 className="text-4xl md:text-5xl font-light leading-tight">
            Rook, tegenlicht en silhouetten
          </h2>

          <div className="mt-10 space-y-6 text-neutral-400 text-lg leading-relaxed">

            <p>
              Tijdens het fotograferen werd geëxperimenteerd met
              rook, tegenlicht en silhouetten om de collectieve sfeer
              van het supportersvak zichtbaar te maken.
            </p>

            <p>
              Uit honderden beelden werd een selectie gemaakt
              op basis van contrast, vervaging en emotionele intensiteit.
            </p>

          </div>

        </div>

      </section>

      {/* VANFLETEREN */}
      <section className="border-t border-white/10 py-32 px-6">

        <div className="max-w-5xl mx-auto">

          <p className="uppercase tracking-[0.3em] text-sm text-neutral-500 mb-6">
            Inspiratie
          </p>

          <h2 className="text-4xl md:text-6xl font-light mb-16">
            Stephan Vanfleteren
          </h2>

          <div className="grid md:grid-cols-2 gap-16 text-neutral-400 text-lg leading-relaxed">

            <p>
              Stephan Vanfleteren is een Belgische fotograaf die
              bekendstaat om zijn krachtige zwart-witfotografie
              en documentaire beeldtaal.
            </p>

            <p>
              Net zoals Vanfleteren probeert deze reeks niet alleen
              mensen vast te leggen, maar vooral de collectieve energie
              en de intense sfeer van een groep voelbaar te maken.
            </p>

          </div>

        </div>

      </section>

      {/* END SPACE */}
      <div className="h-32" />

    </main>
  );
}