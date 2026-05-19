"use client"

import { useState } from "react"
import SidebarSlider from "@/components/SidebarSlider"
import { GiHamburgerMenu } from "react-icons/gi"

export default function GlobalNavbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <>
      {/* TOP BAR */}
      <div className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 py-4 bg-black/40 backdrop-blur-md">

        <div className="flex items-center space-x-3">

          <button
            className="p-2 text-white hover:text-neutral-400 transition focus:outline-none"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Open navigation menu"
          >
            <GiHamburgerMenu size={22} />
          </button>

          <span className="text-white tracking-wide font-medium">
            Menno Coolen
          </span>

        </div>

      </div>

      {/* SIDEBAR */}
      <SidebarSlider
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      >

        <nav className="flex flex-col space-y-6 text-white mt-10">

          <a
            href="/home"
            className="text-2xl hover:text-neutral-400 transition"
          >
            Home
          </a>

          <a
            href="/project1"
            className="text-2xl hover:text-neutral-400 transition"
          >
            Reeks
          </a>

          <a
            href="/context"
            className="text-2xl hover:text-neutral-400 transition"
          >
            Context
          </a>

          <a
            href="/about"
            className="text-2xl hover:text-neutral-400 transition"
          >
            Over het Project
          </a>

          <a
            href="/contact"
            className="text-2xl hover:text-neutral-400 transition"
          >
            Contact
          </a>

        </nav>

      </SidebarSlider>
    </>
  )
}