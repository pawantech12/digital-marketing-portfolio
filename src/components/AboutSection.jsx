"use client";

import Image from "next/image";
import { ArrowUpRight, BadgeCheck, Sparkles } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#0A0A0F] py-24">
      {/* Background Glow */}
      <div
        className="absolute top-0 left-0
        h-[320px] w-[320px]
        rounded-full bg-violet-600/15 blur-[120px]"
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
        <div
          className="grid items-center gap-14
          lg:grid-cols-2"
        >
          {/* Image Side */}
          <div className="relative flex justify-center lg:justify-start">
            {/* Glow */}
            <div
              className="absolute inset-0
              bg-gradient-to-br
              from-violet-500/20 to-fuchsia-500/10
              blur-[80px]"
            />

            {/* Main Card */}
            <div
              className="relative overflow-hidden
              rounded-[34px]
              border border-white/10
              bg-white/[0.04]
              p-4 backdrop-blur-2xl"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-[28px]">
                <Image
                  src="/about.png"
                  alt="Digital Marketing Specialist"
                  width={600}
                  height={700}
                  className="h-[520px] w-full object-cover
                  transition-all duration-700
                  hover:scale-105"
                />
              </div>

              {/* Floating Card */}
              <div
                className="absolute bottom-8 left-8 right-8
                rounded-2xl border border-white/10
                bg-black/40 p-5 backdrop-blur-xl"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-12 w-12
                    items-center justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    from-violet-600 to-fuchsia-600"
                  >
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-white">
                      Performance Marketing
                    </h4>

                    <p className="mt-1 text-sm text-neutral-300">
                      Focused on growth, leads & conversions
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="max-w-2xl">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2
              rounded-full border border-violet-500/20
              bg-violet-500/10
              px-4 py-2 backdrop-blur-xl"
            >
              <BadgeCheck className="h-4 w-4 text-violet-400" />

              <span className="text-sm font-semibold text-violet-300">
                About Me
              </span>
            </div>

            {/* Heading */}
            <h2
              className="mt-6 text-4xl font-bold tracking-tight
              text-white sm:text-5xl sm:leading-[1.1]"
            >
              Helping Brands Grow With
              <span
                className="block bg-gradient-to-r
                from-violet-400 via-fuchsia-400 to-pink-400
                bg-clip-text text-transparent"
              >
                Strategic Digital Marketing
              </span>
            </h2>

            {/* Description */}
            <p
              className="mt-6 text-base leading-8
              text-neutral-400 sm:text-lg"
            >
              I help businesses improve visibility, generate quality leads, and
              grow online through performance-driven marketing strategies,
              creative campaigns, and modern digital solutions.
            </p>

            {/* Mini Cards */}
            <div
              className="mt-10 grid gap-4
              sm:grid-cols-2"
            >
              <div
                className="rounded-3xl border border-white/10
                bg-white/[0.03]
                p-6 backdrop-blur-xl"
              >
                <h3 className="text-3xl font-bold text-white">50+</h3>

                <p className="mt-2 text-sm text-neutral-400">
                  Campaigns Managed
                </p>
              </div>

              <div
                className="rounded-3xl border border-white/10
                bg-white/[0.03]
                p-6 backdrop-blur-xl"
              >
                <h3 className="text-3xl font-bold text-white">4X+</h3>

                <p className="mt-2 text-sm text-neutral-400">Average ROAS</p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10">
              <button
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
                Let’s Work Together
                <ArrowUpRight
                  className="h-4 w-4 transition-all duration-300
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
