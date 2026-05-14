"use client";

import {
  ArrowUpRight,
  TrendingUp,
  Users,
  MousePointerClick,
} from "lucide-react";

const caseStudies = [
  {
    title: "Fashion Brand Campaign",
    category: "Meta Ads",
    result: "4.8X ROAS",
    growth: "+210% Sales Growth",
    description:
      "Scaled an e-commerce fashion brand using high-converting Meta Ads and retargeting campaigns.",
    icon: TrendingUp,
  },
  {
    title: "Local Business Lead Generation",
    category: "Google Ads",
    result: "1,200+ Leads",
    growth: "-38% Cost Per Lead",
    description:
      "Generated high-quality leads through optimized Google Search campaigns and landing pages.",
    icon: MousePointerClick,
  },
  {
    title: "Personal Brand Growth",
    category: "Social Media",
    result: "100K+ Reach",
    growth: "+320% Engagement",
    description:
      "Built a strong social media presence with content strategy and audience engagement campaigns.",
    icon: Users,
  },
];

export default function Results() {
  return (
    <section
      id="results"
      className="relative overflow-hidden bg-[#FFFFFF] py-24"
    >
      {/* Background Glow */}
      <div
        className="absolute top-0 right-0
        h-[300px] w-[300px]
        rounded-full bg-violet-200/30 blur-[120px]"
      />

      <div
        className="absolute bottom-0 left-0
        h-[260px] w-[260px]
        rounded-full bg-fuchsia-200/30 blur-[120px]"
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
              bg-violet-50
              px-4 py-2"
            >
              <span className="text-sm font-semibold text-violet-700">
                Results & Case Studies
              </span>
            </div>

            {/* Heading */}
            <h2
              className="mt-6 text-4xl font-bold tracking-tight
              text-neutral-900 sm:text-5xl sm:leading-[1.1]"
            >
              Real Campaigns.
              <span
                className="block bg-gradient-to-r
                from-violet-600 to-fuchsia-600
                bg-clip-text text-transparent"
              >
                Real Business Growth.
              </span>
            </h2>
          </div>

          {/* Description */}
          <p
            className="max-w-lg text-base leading-8
            text-neutral-600 sm:text-lg"
          >
            Performance-focused marketing strategies designed to generate
            measurable growth, quality leads, and better ROI for businesses.
          </p>
        </div>

        {/* Case Studies */}
        <div
          className="mt-16 grid gap-6
          lg:grid-cols-3"
        >
          {caseStudies.map((study, index) => {
            const Icon = study.icon;

            return (
              <div
                key={index}
                className="group relative overflow-hidden
                rounded-[30px]
                border border-neutral-200/80
                bg-[#FAFAFC]
                p-7
                transition-all duration-500
                hover:-translate-y-2
                hover:border-violet-200
                hover:shadow-[0_20px_60px_rgba(124,58,237,0.08)]"
              >
                {/* Gradient Hover */}
                <div
                  className="absolute inset-0
                  bg-gradient-to-br
                  from-violet-500/[0.03]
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

                  {/* Category */}
                  <span
                    className="rounded-full border border-violet-200
                    bg-violet-50
                    px-3 py-1
                    text-xs font-semibold text-violet-700"
                  >
                    {study.category}
                  </span>
                </div>

                {/* Content */}
                <div className="relative z-10 mt-8">
                  <h3
                    className="text-2xl font-bold
                    tracking-tight text-neutral-900"
                  >
                    {study.result}
                  </h3>

                  <p
                    className="mt-2 text-sm font-semibold
                    text-emerald-600"
                  >
                    {study.growth}
                  </p>

                  <h4
                    className="mt-6 text-lg font-semibold
                    text-neutral-900"
                  >
                    {study.title}
                  </h4>

                  <p
                    className="mt-4 text-[15px]
                    leading-7 text-neutral-600"
                  >
                    {study.description}
                  </p>
                </div>

                {/* Bottom */}
                <div
                  className="relative z-10 mt-8 flex items-center
                  justify-between"
                >
                  <div
                    className="h-[1px] flex-1
                    bg-gradient-to-r
                    from-violet-200
                    to-transparent"
                  />

                  <button
                    className="ml-4 inline-flex items-center gap-2
                    text-sm font-semibold text-violet-700
                    transition-all duration-300
                    hover:gap-3"
                  >
                    View Details
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300
                      group-hover:translate-x-0.5
                      group-hover:-translate-y-0.5"
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
