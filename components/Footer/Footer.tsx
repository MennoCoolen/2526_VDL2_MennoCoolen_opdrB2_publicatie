"use client"

import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full border-t border-white/10 bg-neutral-950 text-neutral-500">

      <div className="max-w-6xl mx-auto px-6 py-16 text-center">

        {/* PROJECT INFO */}
        <p className="uppercase tracking-[0.3em] text-xs mb-6">
          VIEW/FINDER #01
        </p>

        <p className="text-sm">
          © {currentYear} Menno Coolen
        </p>

        <p className="text-sm mt-2 text-neutral-600">
          A tribute to Stephan Vanfleteren
        </p>

        {/* PARTNERS */}
        <div className="mt-12">

          <p className="uppercase tracking-[0.3em] text-xs text-neutral-600 mb-6">
            Partners
          </p>

          <div className="flex flex-wrap justify-center gap-8 text-sm text-neutral-500">

            <span>FOMU</span>
            <span>Stad Antwerpen</span>
            <span>Knack</span>
            <span>AP Hogeschool</span>

          </div>

        </div>

        {/* LINKS */}
        <div className="flex justify-center gap-6 text-sm mt-12 flex-wrap">

          <Link
            href="/terms-of-agreement"
            className="hover:text-white transition"
          >
            Algemene Voorwaarden
          </Link>

          <Link
            href="/copyright-regulations"
            className="hover:text-white transition"
          >
            Copyright
          </Link>

          <Link
            href="/cookie-settings"
            className="hover:text-white transition"
          >
            Cookies
          </Link>

        </div>

      </div>

    </footer>
  )
}