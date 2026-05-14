"use client";

import {
  ArrowUpRight,
  BarChart3,
  Megaphone,
  Search,
  Sparkles,
} from "lucide-react";

const services = [
  {
    icon: Megaphone,
    title: "Meta Ads",
    description:
      "Strategic Facebook & Instagram campaigns focused on quality leads and scalable growth.",
  },
  {
    icon: BarChart3,
    title: "Google Ads",
    description:
      "Performance-driven campaigns designed to increase traffic, visibility, and conversions.",
  },
  {
    icon: Search,
    title: "SEO Strategy",
    description:
      "Keyword-focused SEO strategies to improve rankings and long-term organic growth.",
  },
  {
    icon: Sparkles,
    title: "Social Media Growth",
    description:
      "Creative content and engagement strategies to build a strong online presence.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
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
                Services
              </span>
            </div>

            {/* Heading */}
            <h2
              className="mt-6 text-4xl font-bold tracking-tight
              text-neutral-900 sm:text-5xl sm:leading-[1.1]"
            >
              Digital Marketing Services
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
            Helping brands grow through strategic advertising, SEO, and
            performance-focused marketing solutions.
          </p>
        </div>

        {/* Services Grid */}
        <div
          className="mt-16 grid gap-6
          sm:grid-cols-2 xl:grid-cols-4"
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="group relative overflow-hidden
                rounded-[30px]
                border border-neutral-200/80
                bg-white/80
                p-7
                backdrop-blur-xl
                shadow-[0_10px_40px_rgba(0,0,0,0.04)]
                transition-all duration-500
                hover:-translate-y-2
                hover:border-violet-200
                hover:shadow-[0_20px_60px_rgba(124,58,237,0.10)]"
              >
                {/* Hover Gradient */}
                <div
                  className="absolute inset-0
                  bg-gradient-to-br
                  from-violet-500/[0.03]
                  via-transparent
                  to-fuchsia-500/[0.04]
                  opacity-0 transition-all duration-500
                  group-hover:opacity-100"
                />

                {/* Top */}
                <div className="relative z-10 flex items-start justify-between">
                  {/* Icon */}
                  <div
                    className="flex h-14 w-14 items-center justify-center
                    rounded-2xl
                    bg-gradient-to-br from-violet-600 to-fuchsia-600
                    shadow-[0_10px_25px_rgba(168,85,247,0.22)]"
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  {/* Arrow */}
                  <div
                    className="flex h-10 w-10 items-center justify-center
                    rounded-full border border-neutral-200
                    text-neutral-400
                    transition-all duration-300
                    group-hover:border-violet-200
                    group-hover:bg-violet-50
                    group-hover:text-violet-600"
                  >
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300
                      group-hover:translate-x-0.5
                      group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10 mt-8">
                  <h3
                    className="text-xl font-semibold
                    tracking-tight text-neutral-900"
                  >
                    {service.title}
                  </h3>

                  <p
                    className="mt-4 text-[15px]
                    leading-7 text-neutral-600"
                  >
                    {service.description}
                  </p>
                </div>

                {/* Bottom Line */}
                <div
                  className="relative z-10 mt-8 h-[1px]
                  w-full bg-gradient-to-r
                  from-violet-200/0
                  via-violet-200
                  to-fuchsia-200/0"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
