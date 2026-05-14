"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Mail,
  BarChart3,
} from "lucide-react";

const navigation = [
  {
    name: "Home",
    href: "#home",
  },
  {
    name: "Services",
    href: "#services",
  },
  {
    name: "Results",
    href: "#results",
  },
  {
    name: "About",
    href: "#about",
  },
  {
    name: "Contact",
    href: "#contact",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#07070A]">
      {/* Background Glow */}
      <div
        className="absolute top-0 left-0
        h-[320px] w-[320px]
        rounded-full bg-violet-600/10 blur-[120px]"
      />

      <div
        className="absolute bottom-0 right-0
        h-[260px] w-[260px]
        rounded-full bg-fuchsia-600/10 blur-[120px]"
      />

      {/* Grid */}
      <div
        className="absolute inset-0
        bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)]
        bg-[size:70px_70px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6">
        {/* CTA Card */}
        <div className="pt-24">
          <div
            className="relative overflow-hidden
            rounded-[36px]
            border border-white/10
            bg-white/[0.04]
            p-8 sm:p-10 lg:p-14
            backdrop-blur-2xl"
          >
            {/* Glow */}
            <div
              className="absolute inset-0
              bg-gradient-to-br
              from-violet-500/[0.06]
              to-fuchsia-500/[0.04]"
            />

            <div
              className="relative z-10 flex flex-col gap-10
              lg:flex-row lg:items-center lg:justify-between"
            >
              {/* Left */}
              <div className="max-w-2xl">
                <span
                  className="inline-flex items-center
                  rounded-full border border-violet-500/20
                  bg-violet-500/10
                  px-4 py-2"
                >
                  <span className="text-sm font-semibold text-violet-300">
                    Ready To Grow?
                  </span>
                </span>

                <h2
                  className="mt-6 text-4xl font-bold
                  tracking-tight text-white
                  sm:text-5xl sm:leading-[1.08]"
                >
                  Let’s Build A Strong
                  <span
                    className="block bg-gradient-to-r
                    from-violet-400 via-fuchsia-400 to-pink-400
                    bg-clip-text text-transparent"
                  >
                    Digital Presence
                  </span>
                </h2>

                <p
                  className="mt-5 max-w-xl
                  text-base leading-8
                  text-neutral-400 sm:text-lg"
                >
                  Helping businesses grow with strategic ads, SEO, and modern
                  performance marketing.
                </p>
              </div>

              {/* Button */}
              <div>
                <Link
                  href="#contact"
                  className="group inline-flex items-center gap-2
                  rounded-2xl
                  bg-gradient-to-r
                  from-violet-600 to-fuchsia-600
                  px-7 py-4
                  text-sm font-semibold text-white
                  shadow-[0_12px_30px_rgba(168,85,247,0.25)]
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-[0_15px_35px_rgba(217,70,239,0.35)]"
                >
                  Start Your Project
                  <ArrowUpRight
                    className="h-4 w-4 transition-all duration-300
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Main */}
        <div
          className="flex flex-col gap-14
          border-b border-white/10
          py-16 lg:flex-row
          lg:items-start lg:justify-between"
        >
          {/* Left */}
          <div className="max-w-md">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div
                className="flex h-14 w-14
                items-center justify-center
                rounded-3xl
                bg-gradient-to-br
                from-violet-600 to-fuchsia-600
                shadow-[0_10px_30px_rgba(168,85,247,0.25)]"
              >
                <BarChart3 className="h-6 w-6 text-white" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">
                  Sarah
                  <span className="text-violet-400">.media</span>
                </h3>

                <p className="mt-1 text-sm text-neutral-400">
                  Digital Marketing Specialist
                </p>
              </div>
            </Link>

            {/* Description */}
            <p
              className="mt-6 text-[15px]
              leading-8 text-neutral-400"
            >
              Performance-focused marketing strategies designed to help brands
              grow faster, improve visibility, and generate better results
              online.
            </p>

            {/* Socials */}
            <div className="mt-8 flex items-center gap-3">
              {[Instagram, Linkedin, Mail].map((Icon, index) => (
                <Link
                  key={index}
                  href="#"
                  className="group flex h-12 w-12
                    items-center justify-center
                    rounded-2xl
                    border border-white/10
                    bg-white/[0.03]
                    text-neutral-400
                    transition-all duration-300
                    hover:border-violet-500/20
                    hover:bg-violet-500/10
                    hover:text-white"
                >
                  <Icon
                    className="h-5 w-5
                      transition-transform duration-300
                      group-hover:scale-110"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Right */}
          <div
            className="grid gap-10
            sm:grid-cols-2 lg:gap-16"
          >
            {/* Navigation */}
            <div>
              <h4
                className="text-sm font-semibold
                uppercase tracking-[0.18em]
                text-neutral-500"
              >
                Navigation
              </h4>

              <div className="mt-6 flex flex-col gap-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="w-fit text-[15px]
                    text-neutral-400
                    transition-all duration-300
                    hover:text-white"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4
                className="text-sm font-semibold
                uppercase tracking-[0.18em]
                text-neutral-500"
              >
                Contact
              </h4>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-sm text-neutral-500">Email</p>

                  <Link
                    href="mailto:hello@example.com"
                    className="mt-2 inline-block
                    text-[15px] text-neutral-300
                    transition-all duration-300
                    hover:text-white"
                  >
                    hello@example.com
                  </Link>
                </div>

                <div>
                  <p className="text-sm text-neutral-500">Phone</p>

                  <p className="mt-2 text-[15px] text-neutral-300">
                    +91 98765 43210
                  </p>
                </div>

                <div>
                  <p className="text-sm text-neutral-500">Location</p>

                  <p className="mt-2 text-[15px] text-neutral-300">
                    Mumbai, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="flex flex-col gap-4 py-7
          text-center sm:flex-row
          sm:items-center sm:justify-between"
        >
          <p className="text-sm text-neutral-500">
            © 2026 Sarah.media. All rights reserved.
          </p>

          <p className="text-sm text-neutral-500">
            Designed for modern digital growth.
          </p>
        </div>
      </div>
    </footer>
  );
}
