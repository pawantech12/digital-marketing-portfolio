"use client";

import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Aarav Sharma",
    role: "Founder, Fashion Brand",
    review:
      "The campaign strategy delivered excellent results. We saw a significant increase in sales and engagement within a short period.",
  },
  {
    name: "Priya Mehta",
    role: "Personal Brand Coach",
    review:
      "Professional, creative, and highly focused on growth. The social media strategy helped us build a much stronger online presence.",
  },
  {
    name: "Rahul Verma",
    role: "Local Business Owner",
    review:
      "Lead quality improved massively after running optimized ad campaigns. Communication and execution were outstanding throughout.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#F7F7FB] py-24"
    >
      {/* Background Glow */}
      <div
        className="absolute top-0 left-0
        h-[300px] w-[300px]
        rounded-full bg-violet-200/40 blur-[120px]"
      />

      <div
        className="absolute bottom-0 right-0
        h-[260px] w-[260px]
        rounded-full bg-fuchsia-200/40 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6">
        {/* Header */}
        <div
          className="flex flex-col gap-8
          lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            {/* Badge */}
            <div
              className="inline-flex items-center
              rounded-full border border-violet-200
              bg-white/80
              px-4 py-2
              shadow-sm backdrop-blur-xl"
            >
              <span className="text-sm font-semibold text-violet-700">
                Testimonials
              </span>
            </div>

            {/* Heading */}
            <h2
              className="mt-6 text-4xl font-bold tracking-tight
              text-neutral-900 sm:text-5xl sm:leading-[1.1]"
            >
              Trusted By Brands
              <span
                className="block bg-gradient-to-r
                from-violet-600 to-fuchsia-600
                bg-clip-text text-transparent"
              >
                Focused On Real Growth
              </span>
            </h2>
          </div>

          {/* Description */}
          <p
            className="max-w-lg text-base leading-8
            text-neutral-600 sm:text-lg"
          >
            Helping businesses grow with performance-focused marketing
            strategies, creative campaigns, and measurable digital results.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div
          className="mt-16 grid gap-6
          lg:grid-cols-3"
        >
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden
              rounded-[30px]
              border border-neutral-200/80
              bg-white/80
              p-7 backdrop-blur-xl
              shadow-[0_10px_40px_rgba(0,0,0,0.04)]
              transition-all duration-500
              hover:-translate-y-2
              hover:border-violet-200
              hover:shadow-[0_20px_60px_rgba(124,58,237,0.08)]"
            >
              {/* Hover Glow */}
              <div
                className="absolute inset-0
                bg-gradient-to-br
                from-violet-500/[0.03]
                to-fuchsia-500/[0.04]
                opacity-0 transition-all duration-500
                group-hover:opacity-100"
              />

              {/* Quote Icon */}
              <div
                className="relative z-10 flex h-14 w-14
                items-center justify-center
                rounded-2xl
                bg-gradient-to-br
                from-violet-600 to-fuchsia-600
                shadow-[0_10px_25px_rgba(168,85,247,0.20)]"
              >
                <Quote className="h-6 w-6 text-white" />
              </div>

              {/* Stars */}
              <div className="relative z-10 mt-7 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="h-4 w-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Review */}
              <p
                className="relative z-10 mt-6
                text-[15px] leading-8
                text-neutral-600"
              >
                “{item.review}”
              </p>

              {/* Bottom */}
              <div className="relative z-10 mt-8 flex items-center gap-4">
                {/* Avatar */}
                <div
                  className="flex h-12 w-12 items-center justify-center
                  rounded-full
                  bg-gradient-to-br
                  from-violet-600 to-fuchsia-600
                  text-sm font-bold text-white"
                >
                  {item.name.charAt(0)}
                </div>

                {/* Info */}
                <div>
                  <h4 className="text-base font-semibold text-neutral-900">
                    {item.name}
                  </h4>

                  <p className="mt-1 text-sm text-neutral-500">{item.role}</p>
                </div>
              </div>

              {/* Bottom Border */}
              <div
                className="relative z-10 mt-8 h-[1px]
                w-full bg-gradient-to-r
                from-violet-200
                to-transparent"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
