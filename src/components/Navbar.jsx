"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Menu,
  X,
  BarChart3,
} from "lucide-react";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Results", href: "#results" },
  { name: "About", href: "#about" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Header */}
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
          scrolled ? "py-4" : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div
            className={`relative flex items-center justify-between
            rounded-[26px]
            border border-white/10
            transition-all duration-500
            ${
              scrolled
                ? "bg-[#0D0D12]/85 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
                : "bg-[#0D0D12]/65 backdrop-blur-xl"
            }
            px-5 lg:px-7 h-[74px]`}
          >
            {/* Glow */}
            <div
              className="absolute inset-0 rounded-[26px]
              bg-gradient-to-r from-violet-500/5 via-transparent to-fuchsia-500/5"
            />

            {/* Logo */}
            <Link
              href="/"
              className="relative z-10 flex items-center gap-3 group"
            >
              <div
                className="flex h-11 w-11 items-center justify-center
                rounded-2xl
                bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-600
                shadow-[0_10px_25px_rgba(168,85,247,0.35)]
                transition-all duration-300
                group-hover:scale-105"
              >
                <BarChart3 className="h-5 w-5 text-white" />
              </div>

              <div className="leading-none">
                <h2 className="text-[17px] font-semibold tracking-tight text-white">
                  Sarah
                  <span className="text-violet-400">.media</span>
                </h2>

                <p className="mt-1 text-[11px] font-medium text-neutral-400">
                  Digital Marketing Specialist
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              className="relative z-10 hidden lg:flex items-center
              rounded-full border border-white/10
              bg-white/[0.04]
              backdrop-blur-xl
              p-1.5"
            >
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group relative rounded-full px-5 py-2.5
                  text-sm font-medium text-neutral-300
                  transition-all duration-300
                  hover:text-white"
                >
                  {/* Hover Background */}
                  <span
                    className="absolute inset-0 rounded-full
                    bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10
                    opacity-0 transition-all duration-300
                    group-hover:opacity-100"
                  />

                  {/* Hover Border */}
                  <span
                    className="absolute inset-0 rounded-full
                    border border-transparent
                    transition-all duration-300
                    group-hover:border-violet-500/20"
                  />

                  <span className="relative z-10">{item.name}</span>
                </Link>
              ))}
            </nav>

            {/* Desktop Right */}
            <div className="relative z-10 hidden lg:flex items-center gap-3">
              {/* Socials */}
              <div
                className="flex items-center gap-2
                rounded-full border border-white/10
                bg-white/[0.04]
                px-2 py-2"
              >
                <Link
                  href="#"
                  className="flex h-9 w-9 items-center justify-center
                  rounded-full text-neutral-400
                  transition-all duration-300
                  hover:bg-white/10 hover:text-white"
                >
                  <Instagram className="h-4 w-4" />
                </Link>

                <Link
                  href="#"
                  className="flex h-9 w-9 items-center justify-center
                  rounded-full text-neutral-400
                  transition-all duration-300
                  hover:bg-white/10 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </Link>
              </div>

              {/* CTA */}
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2
                rounded-full
                bg-gradient-to-r from-violet-600 to-fuchsia-600
                px-6 py-3
                text-sm font-semibold text-white
                shadow-[0_10px_25px_rgba(168,85,247,0.28)]
                transition-all duration-300
                hover:shadow-[0_12px_30px_rgba(217,70,239,0.35)]
                hover:-translate-y-0.5"
              >
                Let’s Talk
                <ArrowUpRight
                  className="h-4 w-4 transition-all duration-300
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5"
                />
              </Link>
            </div>

            {/* Mobile Button */}
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="relative z-10 lg:hidden flex h-11 w-11
              items-center justify-center rounded-2xl
              border border-white/10
              bg-white/[0.05]
              text-white transition-all duration-300
              hover:bg-white/[0.08]"
            >
              {mobileMenu ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0  lg:hidden transition-all z-50 duration-500 ${
          mobileMenu ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileMenu(false)}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Sidebar */}
        <div
          className={`absolute top-0 right-0 h-full
          w-[84%] max-w-[340px]
          border-l border-white/10
          bg-[#0D0D12]
          transition-all duration-500
          ${mobileMenu ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex h-full flex-col p-6">
            {/* Mobile Logo */}
            <div className="flex items-center gap-3 mb-10">
              <div
                className="flex h-11 w-11 items-center justify-center
                rounded-2xl
                bg-gradient-to-br from-violet-600 to-fuchsia-600"
              >
                <BarChart3 className="h-5 w-5 text-white" />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-white">
                  Sarah
                  <span className="text-violet-400">.media</span>
                </h2>

                <p className="text-xs text-neutral-400">Performance Marketer</p>
              </div>
            </div>

            {/* Mobile Nav */}
            <nav className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenu(false)}
                  className="group flex items-center justify-between
                  rounded-2xl border border-white/5
                  bg-white/[0.03]
                  px-5 py-4
                  text-sm font-medium text-neutral-300
                  transition-all duration-300
                  hover:border-violet-500/20
                  hover:bg-violet-500/10
                  hover:text-white"
                >
                  {item.name}

                  <ArrowUpRight
                    className="h-4 w-4 opacity-50
                    transition-all duration-300
                    group-hover:translate-x-1
                    group-hover:-translate-y-1"
                  />
                </Link>
              ))}
            </nav>

            {/* Bottom */}
            <div className="mt-auto pt-8">
              {/* CTA */}
              <Link
                href="#contact"
                onClick={() => setMobileMenu(false)}
                className="flex items-center justify-center gap-2
                rounded-2xl
                bg-gradient-to-r from-violet-600 to-fuchsia-600
                px-6 py-4
                text-sm font-semibold text-white
                shadow-[0_10px_25px_rgba(168,85,247,0.25)]"
              >
                Start Your Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              {/* Socials */}
              <div className="mt-6 flex items-center gap-3">
                <Link
                  href="#"
                  className="flex h-11 w-11 items-center justify-center
                  rounded-2xl border border-white/10
                  bg-white/[0.03]
                  text-neutral-400 transition-all duration-300
                  hover:bg-white/10 hover:text-white"
                >
                  <Instagram className="h-4 w-4" />
                </Link>

                <Link
                  href="#"
                  className="flex h-11 w-11 items-center justify-center
                  rounded-2xl border border-white/10
                  bg-white/[0.03]
                  text-neutral-400 transition-all duration-300
                  hover:bg-white/10 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
