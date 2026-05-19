export default function HomePage() {
  return (
    <div
      className="relative h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/img/1.jpg')" }}
    >
      {/* donkere overlay */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">

        {/* kleine label */}
        <p className="uppercase tracking-[0.35em] text-sm text-neutral-400 mb-6">
          VIEW/FINDER #01
        </p>

        {/* titel */}
        <h1 className="text-5xl sm:text-7xl font-semibold text-white tracking-[0.08em]">
          IN THE SMOKE
        </h1>

        {/* subtitle */}
        <p className="mt-6 text-neutral-300 text-sm sm:text-base">
          A tribute to Stephan Vanfleteren
        </p>

        <p className="text-neutral-500 text-sm mt-1">
          by Menno Coolen
        </p>

        {/* introtekst */}
        <p className="mt-10 text-lg text-neutral-300 max-w-2xl leading-relaxed">
          Een fotografische reeks over collectiviteit, sfeer en identiteit
          binnen het supportersvak. Rook, licht en beweging vervagen de grens
          tussen individu en massa.
        </p>

        {/* knop */}
        <a
          href="/project1"
          className="group mt-10 inline-flex items-center gap-3 px-8 py-3 border border-white/30 text-white rounded-full tracking-wide hover:bg-white hover:text-black transition-all duration-300"
        >
          Bekijk de reeks

          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>

      </div>
    </div>
  )
}