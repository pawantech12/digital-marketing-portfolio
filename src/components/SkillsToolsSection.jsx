"use client";

import {
  BarChart3,
  Search,
  Globe,
  PenTool,
  Instagram,
  LineChart,
  Layers3,
  Sparkles,
} from "lucide-react";

const tools = [
  {
    icon: BarChart3,
    name: "Meta Ads Manager",
  },
  {
    icon: Search,
    name: "Google Ads",
  },
  {
    icon: LineChart,
    name: "Google Analytics",
  },
  {
    icon: Globe,
    name: "SEO Strategy",
  },
  {
    icon: Instagram,
    name: "Social Media Marketing",
  },
  {
    icon: PenTool,
    name: "Content Strategy",
  },
  {
    icon: Layers3,
    name: "Brand Positioning",
  },
  {
    icon: Sparkles,
    name: "Creative Campaigns",
  },
];

export default function SkillsTools() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#07070A] py-24"
    >
      {/* Background Glow */}
      <div
        className="absolute top-0 left-0
        h-[320px] w-[320px]
        rounded-full bg-violet-600/15 blur-[120px]"
      />

      <div
        className="absolute bottom-0 right-0
        h-[280px] w-[280px]
        rounded-full bg-fuchsia-600/10 blur-[120px]"
      />

      {/* Grid */}
      <div
        className="absolute inset-0
        bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)]
        bg-[size:70px_70px]"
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
              rounded-full border border-violet-500/20
              bg-violet-500/10
              px-4 py-2 backdrop-blur-xl"
            >
              <span className="text-sm font-semibold text-violet-300">
                Skills & Tools
              </span>
            </div>

            {/* Heading */}
            <h2
              className="mt-6 text-4xl font-bold tracking-tight
              text-white sm:text-5xl sm:leading-[1.1]"
            >
              Modern Marketing Tools
              <span
                className="block bg-gradient-to-r
                from-violet-400 via-fuchsia-400 to-pink-400
                bg-clip-text text-transparent"
              >
                Built For Digital Growth
              </span>
            </h2>
          </div>

          {/* Description */}
          <p
            className="max-w-lg text-base leading-8
            text-neutral-400 sm:text-lg"
          >
            Using performance-focused tools and creative strategies to build
            campaigns that drive real engagement, visibility, and conversions.
          </p>
        </div>

        {/* Tools Grid */}
        <div
          className="mt-16 grid gap-5
          sm:grid-cols-2 lg:grid-cols-4"
        >
          {tools.map((tool, index) => {
            const Icon = tool.icon;

            return (
              <div
                key={index}
                className="group relative overflow-hidden
                rounded-[28px]
                border border-white/10
                bg-white/[0.03]
                p-6 backdrop-blur-xl
                transition-all duration-500
                hover:-translate-y-2
                hover:border-violet-500/20
                hover:bg-white/[0.05]
                hover:shadow-[0_20px_60px_rgba(124,58,237,0.12)]"
              >
                {/* Hover Glow */}
                <div
                  className="absolute inset-0
                  bg-gradient-to-br
                  from-violet-500/[0.05]
                  to-fuchsia-500/[0.05]
                  opacity-0 transition-all duration-500
                  group-hover:opacity-100"
                />

                {/* Icon */}
                <div
                  className="relative z-10 flex h-14 w-14
                  items-center justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-violet-600 to-fuchsia-600
                  shadow-[0_10px_30px_rgba(168,85,247,0.25)]"
                >
                  <Icon className="h-6 w-6 text-white" />
                </div>

                {/* Content */}
                <div className="relative z-10 mt-7">
                  <h3
                    className="text-lg font-semibold
                    tracking-tight text-white"
                  >
                    {tool.name}
                  </h3>

                  <p
                    className="mt-3 text-sm leading-7
                    text-neutral-400"
                  >
                    Strategic implementation focused on performance, audience
                    growth, and measurable business results.
                  </p>
                </div>

                {/* Bottom Line */}
                <div
                  className="relative z-10 mt-8 h-[1px]
                  w-full bg-gradient-to-r
                  from-violet-500/40
                  to-transparent"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
