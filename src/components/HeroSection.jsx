"use client";

import Link from "next/link";
import { ArrowUpRight, BadgeCheck, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#07070A] pt-36 pb-24"
    >
      {/* Background Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2
        h-[500px] w-[500px]
        rounded-full bg-violet-600/20 blur-[140px]"
      />

      <div
        className="absolute bottom-0 right-0
        h-[300px] w-[300px]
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
          className="grid items-center gap-16
          lg:grid-cols-[1.05fr_0.95fr]"
        >
          {/* Left Content */}
          <div className="max-w-2xl">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2
              rounded-full border border-violet-500/20
              bg-violet-500/10
              px-4 py-2"
            >
              <BadgeCheck className="h-4 w-4 text-violet-400" />

              <span className="text-sm font-medium text-violet-200">
                Digital Marketing Specialist
              </span>
            </div>

            {/* Heading */}
            <h1
              className="mt-7 text-4xl font-bold tracking-tight
              leading-tight text-white
              sm:text-5xl lg:text-6xl lg:leading-[1.08]"
            >
              Scaling Brands Through
              <span
                className="bg-gradient-to-r
                from-violet-400 via-fuchsia-400 to-pink-400
                bg-clip-text text-transparent"
              >
                {" "}
                Meta Ads,
              </span>
              <br />
              SEO & Creative Strategy.
            </h1>

            {/* Description */}
            <p
              className="mt-6 max-w-xl text-base leading-8
              text-neutral-400 sm:text-lg"
            >
              Helping businesses generate quality leads, improve online
              visibility, and grow faster with performance-driven marketing
              strategies.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              {/* Primary Button */}
              <Link
                href="#contact"
                className="group inline-flex items-center justify-center gap-2
                rounded-2xl
                bg-gradient-to-r from-violet-600 to-fuchsia-600
                px-7 py-4
                text-sm font-semibold text-white
                shadow-[0_12px_30px_rgba(168,85,247,0.28)]
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-[0_14px_35px_rgba(217,70,239,0.35)]"
              >
                Let’s Work Together
                <ArrowUpRight
                  className="h-4 w-4 transition-all duration-300
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5"
                />
              </Link>

              {/* Secondary Button */}
              <Link
                href="#results"
                className="inline-flex items-center justify-center
                rounded-2xl border border-white/10
                bg-white/[0.03]
                px-7 py-4
                text-sm font-semibold text-white
                backdrop-blur-xl
                transition-all duration-300
                hover:border-violet-500/20
                hover:bg-violet-500/10"
              >
                View Results
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-14 flex flex-wrap gap-10">
              <div>
                <h3 className="text-3xl font-bold text-white">4X+</h3>

                <p className="mt-2 text-sm text-neutral-400">Average ROAS</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">50+</h3>

                <p className="mt-2 text-sm text-neutral-400">
                  Campaigns Managed
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">100K+</h3>

                <p className="mt-2 text-sm text-neutral-400">Audience Reach</p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Main Card */}
            <div
              className="relative w-full max-w-[480px]
              rounded-[32px]
              border border-white/10
              bg-white/[0.04]
              p-5 backdrop-blur-2xl"
            >
              {/* Top */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-400">
                    Performance Overview
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-white">
                    Campaign Growth
                  </h3>
                </div>

                <div
                  className="flex h-14 w-14 items-center justify-center
                  rounded-2xl
                  bg-gradient-to-br from-violet-600 to-fuchsia-600"
                >
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>

              {/* Graph */}
              <div
                className="mt-8 h-[240px]
                rounded-3xl border border-white/10
                bg-gradient-to-br from-violet-500/10
                to-fuchsia-500/5 p-6"
              >
                <div className="flex h-full items-end gap-3">
                  {[35, 55, 45, 75, 65, 95].map((item, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-full
                      bg-gradient-to-t
                      from-violet-600 to-fuchsia-500"
                      style={{
                        height: `${item}%`,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Bottom */}
              <div
                className="mt-5 flex items-center justify-between
                rounded-2xl border border-white/10
                bg-white/[0.03]
                p-5"
              >
                <div>
                  <p className="text-sm text-neutral-400">Monthly Reach</p>

                  <h4 className="mt-2 text-3xl font-bold text-white">+128%</h4>
                </div>

                <div
                  className="rounded-full bg-emerald-500/10
                  px-4 py-2 text-sm font-semibold
                  text-emerald-400"
                >
                  Growth
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
