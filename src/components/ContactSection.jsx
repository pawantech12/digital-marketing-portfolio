"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  Phone,
  Instagram,
  Linkedin,
  Send,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F7F7FB] py-24"
    >
      {/* Background Glow */}
      <div
        className="absolute top-0 left-0
        h-[320px] w-[320px]
        rounded-full bg-violet-200/40 blur-[120px]"
      />

      <div
        className="absolute bottom-0 right-0
        h-[260px] w-[260px]
        rounded-full bg-fuchsia-200/40 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6">
        {/* Header */}
        <div className="max-w-3xl">
          {/* Badge */}
          <div
            className="inline-flex items-center
            rounded-full border border-violet-200
            bg-white/80
            px-4 py-2
            shadow-sm backdrop-blur-xl"
          >
            <span className="text-sm font-semibold text-violet-700">
              Contact
            </span>
          </div>

          {/* Heading */}
          <h2
            className="mt-6 text-4xl font-bold tracking-tight
            text-neutral-900 sm:text-5xl sm:leading-[1.1]"
          >
            Let’s Build Something
            <span
              className="block bg-gradient-to-r
              from-violet-600 to-fuchsia-600
              bg-clip-text text-transparent"
            >
              Great Together
            </span>
          </h2>

          {/* Description */}
          <p
            className="mt-5 max-w-2xl text-base
            leading-8 text-neutral-600 sm:text-lg"
          >
            Looking to grow your brand through strategic digital marketing, paid
            ads, or social media campaigns? Let’s connect and discuss your next
            project.
          </p>
        </div>

        {/* Main Grid */}
        <div
          className="mt-16 grid gap-8
          lg:grid-cols-[0.9fr_1.1fr]"
        >
          {/* Left Info */}
          <div
            className="rounded-[32px]
            border border-neutral-200/80
            bg-white/80
            p-7 backdrop-blur-xl
            shadow-[0_10px_40px_rgba(0,0,0,0.04)]"
          >
            {/* Top */}
            <div>
              <h3
                className="text-2xl font-bold
                tracking-tight text-neutral-900"
              >
                Let’s Connect
              </h3>

              <p
                className="mt-4 text-[15px]
                leading-7 text-neutral-600"
              >
                Available for freelance projects, brand collaborations, and
                digital marketing campaigns.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="mt-10 space-y-4">
              {/* Email */}
              <div
                className="flex items-center gap-4
                rounded-2xl border border-neutral-200
                bg-[#FAFAFC]
                p-5 transition-all duration-300
                hover:border-violet-200
                hover:bg-violet-50/40"
              >
                <div
                  className="flex h-12 w-12 items-center
                  justify-center rounded-2xl
                  bg-gradient-to-br
                  from-violet-600 to-fuchsia-600"
                >
                  <Mail className="h-5 w-5 text-white" />
                </div>

                <div>
                  <p className="text-sm text-neutral-500">Email Address</p>

                  <h4 className="mt-1 font-semibold text-neutral-900">
                    hello@example.com
                  </h4>
                </div>
              </div>

              {/* Phone */}
              <div
                className="flex items-center gap-4
                rounded-2xl border border-neutral-200
                bg-[#FAFAFC]
                p-5 transition-all duration-300
                hover:border-violet-200
                hover:bg-violet-50/40"
              >
                <div
                  className="flex h-12 w-12 items-center
                  justify-center rounded-2xl
                  bg-gradient-to-br
                  from-violet-600 to-fuchsia-600"
                >
                  <Phone className="h-5 w-5 text-white" />
                </div>

                <div>
                  <p className="text-sm text-neutral-500">Phone Number</p>

                  <h4 className="mt-1 font-semibold text-neutral-900">
                    +91 98765 43210
                  </h4>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="mt-10">
              <h4 className="text-sm font-semibold text-neutral-500">
                Follow On
              </h4>

              <div className="mt-4 flex items-center gap-3">
                <Link
                  href="#"
                  className="flex h-12 w-12 items-center
                  justify-center rounded-2xl
                  border border-neutral-200
                  bg-white text-neutral-600
                  transition-all duration-300
                  hover:border-violet-200
                  hover:bg-violet-50
                  hover:text-violet-700"
                >
                  <Instagram className="h-5 w-5" />
                </Link>

                <Link
                  href="#"
                  className="flex h-12 w-12 items-center
                  justify-center rounded-2xl
                  border border-neutral-200
                  bg-white text-neutral-600
                  transition-all duration-300
                  hover:border-violet-200
                  hover:bg-violet-50
                  hover:text-violet-700"
                >
                  <Linkedin className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className="rounded-[32px]
            border border-neutral-200/80
            bg-white/80
            p-7 backdrop-blur-xl
            shadow-[0_10px_40px_rgba(0,0,0,0.04)]"
          >
            <form className="space-y-5">
              {/* Name */}
              <div>
                <label className="text-sm font-medium text-neutral-700">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="mt-2 h-14 w-full rounded-2xl
                  border border-neutral-200
                  bg-[#FAFAFC]
                  px-5 text-sm text-neutral-900
                  outline-none transition-all duration-300
                  placeholder:text-neutral-400
                  focus:border-violet-300
                  focus:bg-white"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-sm font-medium text-neutral-700">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="mt-2 h-14 w-full rounded-2xl
                  border border-neutral-200
                  bg-[#FAFAFC]
                  px-5 text-sm text-neutral-900
                  outline-none transition-all duration-300
                  placeholder:text-neutral-400
                  focus:border-violet-300
                  focus:bg-white"
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-sm font-medium text-neutral-700">
                  Message
                </label>

                <textarea
                  rows={6}
                  placeholder="Tell me about your project..."
                  className="mt-2 w-full rounded-2xl
                  border border-neutral-200
                  bg-[#FAFAFC]
                  px-5 py-4 text-sm text-neutral-900
                  outline-none transition-all duration-300
                  placeholder:text-neutral-400
                  focus:border-violet-300
                  focus:bg-white"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="group inline-flex items-center gap-2
                rounded-2xl
                bg-gradient-to-r
                from-violet-600 to-fuchsia-600
                px-7 py-4
                text-sm font-semibold text-white
                shadow-[0_12px_30px_rgba(168,85,247,0.22)]
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-[0_15px_35px_rgba(217,70,239,0.30)]"
              >
                Send Message
                <Send
                  className="h-4 w-4 transition-all duration-300
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5"
                />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
