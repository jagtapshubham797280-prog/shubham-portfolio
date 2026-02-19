"use client";

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { AboutModal } from "@/components/AboutModal";
import { AnimatedSection, StaggerContainer } from "@/components/AnimatedSection";
import { Badge } from "@/components/Badge";
import { Button, LinkButton } from "@/components/Button";
import {
  ArrowRight,
  Mail,
  Linkedin,
  Phone,
  MapPin,
  ExternalLink,
  ChevronDown,
} from "lucide-react";

const industries = [
  { label: "Fintech", color: "#3b82f6" },
  { label: "Ed/Fun Tech", color: "#8b5cf6" },
  { label: "SaaS", color: "#ec4899" },
  { label: "AI", color: "#ef4444" },
  { label: "Health", color: "#10b981" },
  { label: "E-commerce", color: "#06b6d4" },
];

const projects = [
  {
    title: "SaaS Product Launch Campaign",
    category: "Performance Marketing",
    gradient: "from-violet-500 via-purple-500 to-indigo-600",
    icon: "🚀",
    description: "Full-funnel campaign strategy with 3.2x ROAS across Meta & Google Ads",
  },
  {
    title: "Fintech Brand Identity",
    category: "Brand Strategy",
    gradient: "from-emerald-400 via-teal-500 to-cyan-600",
    icon: "💳",
    description: "Complete brand positioning and visual identity for a payments startup",
  },
  {
    title: "SEO Growth Engine",
    category: "SEO Optimization",
    gradient: "from-orange-400 via-red-500 to-pink-600",
    icon: "📈",
    description: "Organic traffic increased 280% in 6 months through technical SEO & content",
  },
  {
    title: "Social Media Overhaul",
    category: "Social Media Marketing",
    gradient: "from-blue-400 via-indigo-500 to-purple-600",
    icon: "📱",
    description: "Community-driven social strategy resulting in 150% engagement growth",
  },
  {
    title: "Content Marketing Hub",
    category: "Content Strategy",
    gradient: "from-amber-400 via-yellow-500 to-orange-500",
    icon: "✍️",
    description: "Editorial calendar and content ecosystem for B2B SaaS brand",
  },
  {
    title: "CRM & Email Automation",
    category: "Email Marketing",
    gradient: "from-pink-400 via-rose-500 to-red-500",
    icon: "📧",
    description: "Automated email flows generating 45% higher conversion rates",
  },
];

const services = [
  {
    title: "Brand Strategy",
    description:
      "Positioning, identity, and visual direction that makes your startup unforgettable.",
    icon: "🎯",
  },
  {
    title: "Performance Marketing",
    description:
      "Data-driven campaigns across Google, Meta, and LinkedIn that deliver measurable ROI.",
    icon: "📊",
  },
  {
    title: "SEO & Content",
    description:
      "Technical SEO, keyword strategy, and content that drives organic growth consistently.",
    icon: "🔍",
  },
  {
    title: "Social Media",
    description:
      "Community building, content creation, and engagement strategies that spark conversations.",
    icon: "💬",
  },
];

const stats = [
  { value: "3.2x", label: "Average ROAS" },
  { value: "280%", label: "Organic Traffic Growth" },
  { value: "15+", label: "Brands Served" },
  { value: "45%", label: "Higher Conversions" },
];

export default function Home() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);

  return (
    <>
      <Navbar />
      <AboutModal isOpen={aboutOpen} onClose={() => setAboutOpen(false)} />

      {/* ─── HERO ─── */}
      <motion.section
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative min-h-screen flex flex-col justify-center px-6 pt-28 pb-16 lg:px-16 xl:px-24"
      >
        {/* Subtle gradient orb */}
        <div className="pointer-events-none absolute top-20 right-0 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-emerald-100 via-cyan-50 to-transparent blur-3xl opacity-50" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-violet-100 via-pink-50 to-transparent blur-3xl opacity-40" />

        <div className="relative max-w-6xl mx-auto w-full">
          <StaggerContainer staggerDelay={0.15}>
            <AnimatedSection as="h2" variant="fadeUp" className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[6.5rem] font-bold leading-[0.95] tracking-tight text-zinc-900 mb-8">
              Your shortcut
              <br />
              to a brand that connects
              <br />
              meaning with{" "}
              <span className="italic font-normal text-zinc-600">feeling.</span>
            </AnimatedSection>

            <AnimatedSection
              variant="fadeUp"
              delay={0.4}
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mt-8"
            >
              <p className="text-sm text-zinc-500 max-w-xs leading-relaxed">
                for early-stage tech startups that need direction and identity
              </p>
              <div className="flex flex-wrap items-center gap-4">
                {industries.map((ind) => (
                  <Badge key={ind.label} label={ind.label} color={ind.color} />
                ))}
              </div>
            </AnimatedSection>
          </StaggerContainer>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-xs text-zinc-400 tracking-widest uppercase">
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronDown size={20} className="text-zinc-400" />
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* ─── PORTFOLIO GRID ─── */}
      <section id="work" className="py-24 px-6 lg:px-16 xl:px-24">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-16">
            <span className="text-sm font-medium text-zinc-400 tracking-widest uppercase mb-4 block">
              Selected Work
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-900 leading-tight">
              Campaigns that convert.
              <br />
              <span className="text-zinc-400">Brands that stick.</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <AnimatedSection
                key={project.title}
                variant="fadeUp"
                delay={i * 0.1}
              >
                <motion.div
                  className="group relative overflow-hidden rounded-2xl cursor-pointer"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br ${project.gradient} p-8 flex flex-col justify-between`}
                  >
                    {/* Icon */}
                    <span className="text-5xl">{project.icon}</span>

                    {/* Content overlay */}
                    <div className="relative z-10">
                      <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm mb-2">
                        {project.category}
                      </span>
                      <h3 className="text-xl font-bold text-white mb-1">
                        {project.title}
                      </h3>
                      <p className="text-sm text-white/80 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Hover shimmer */}
                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-500" />

                    {/* Arrow indicator */}
                    <div className="absolute top-6 right-6 rounded-full bg-white/20 p-2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 backdrop-blur-sm">
                      <ArrowRight size={16} className="text-white" />
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES / PROCESS ─── */}
      <section id="services" className="py-24 px-6 lg:px-16 xl:px-24 bg-zinc-950 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
            {/* Left: tagline row + heading */}
            <div>
              <AnimatedSection>
                <div className="flex flex-wrap gap-3 mb-8">
                  {["Earn trust", "Win hearts", "Raise rounds", "Move faster", "Spark excitement"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-zinc-700 px-4 py-1.5 text-xs font-medium text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </AnimatedSection>

              <AnimatedSection>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] mb-8">
                  Brand ready in{" "}
                  <span className="italic font-normal text-zinc-400">
                    two weeks
                  </span>
                  <br />
                  or continuously loved.
                </h2>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <p className="text-zinc-400 leading-relaxed mb-6 max-w-lg">
                  For founders and startups who want high-quality marketing delivered fast.
                  A brand that will make you understandable, trustworthy, and memorable
                  at a fraction of agency cost.
                </p>
                <LinkButton
                  href="#contact"
                  className="bg-white text-zinc-900 hover:bg-zinc-200"
                  size="default"
                >
                  Process + Pricing
                </LinkButton>
              </AnimatedSection>

              {/* Why choose me */}
              <AnimatedSection delay={0.3} className="mt-12">
                <h4 className="text-sm font-semibold text-zinc-300 mb-4">
                  Why founders choose me
                </h4>
                <div className="space-y-3 text-sm text-zinc-400">
                  <p>
                    → <span className="text-white font-medium">Hands-on executor.</span>{" "}
                    One person across all channels for total consistency.
                  </p>
                  <p>
                    → <span className="text-white font-medium">Data-driven.</span>{" "}
                    Every decision backed by analytics, every campaign optimized.
                  </p>
                  <p>
                    → <span className="text-white font-medium">Multi-industry.</span>{" "}
                    SaaS, fintech, e-commerce — proven across verticals.
                  </p>
                  <p>
                    → <span className="text-white font-medium">Full-stack marketer.</span>{" "}
                    From SEO to paid ads to brand strategy, all under one roof.
                  </p>
                </div>
              </AnimatedSection>
            </div>

            {/* Right: Services grid */}
            <div>
              <StaggerContainer staggerDelay={0.12} className="grid gap-6 sm:grid-cols-2">
                {services.map((service) => (
                  <AnimatedSection key={service.title} variant="fadeUp">
                    <div className="group rounded-2xl border border-zinc-800 p-6 hover:border-zinc-600 transition-all duration-500 hover:bg-zinc-900/50 h-full">
                      <span className="text-3xl mb-4 block">{service.icon}</span>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-zinc-500 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </AnimatedSection>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section className="py-16 px-6 lg:px-16 xl:px-24 border-y border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <StaggerContainer
            staggerDelay={0.1}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat) => (
              <AnimatedSection
                key={stat.label}
                variant="fadeUp"
                className="text-center"
              >
                <div className="font-serif text-4xl md:text-5xl font-bold text-zinc-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-zinc-500">{stat.label}</div>
              </AnimatedSection>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ─── ABOUT PREVIEW ─── */}
      <section id="about" className="py-24 px-6 lg:px-16 xl:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
            {/* Left: Photo/gradient */}
            <AnimatedSection variant="slideLeft">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-zinc-100 via-zinc-200 to-zinc-300">
                {/* Decorative elements */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-zinc-900 to-zinc-700 mx-auto mb-6 flex items-center justify-center">
                      <span className="text-white text-4xl font-serif font-bold">SJ</span>
                    </div>
                    <p className="text-zinc-600 text-sm font-medium">Shubham Jagtap</p>
                    <p className="text-zinc-400 text-xs mt-1">Pune, India</p>
                  </div>
                </div>
                {/* Floating badges */}
                <div className="absolute top-8 left-8 rounded-xl bg-white/80 backdrop-blur-sm p-3 shadow-lg">
                  <p className="text-xs font-semibold text-zinc-900">📍 Pune, India</p>
                </div>
                <div className="absolute bottom-8 right-8 rounded-xl bg-white/80 backdrop-blur-sm p-3 shadow-lg">
                  <p className="text-xs font-semibold text-zinc-900">🎓 B.Sc Agriculture</p>
                </div>
                <div className="absolute top-1/3 right-6 rounded-xl bg-zinc-900/90 backdrop-blur-sm p-3 shadow-lg">
                  <p className="text-xs font-semibold text-white">🚀 Digital Marketer</p>
                </div>
              </div>
            </AnimatedSection>

            {/* Right: Content */}
            <div>
              <AnimatedSection variant="slideRight">
                <span className="text-sm font-medium text-zinc-400 tracking-widest uppercase mb-4 block">
                  About Me
                </span>
                <h2 className="font-serif text-4xl md:text-5xl font-bold leading-[1.1] text-zinc-900 mb-6">
                  Experience of a marketer,
                  <br />
                  heart of a maker.
                  <br />
                  <span className="text-zinc-400">Fast, hands-on,</span>
                  <br />
                  sleeves rolled up.
                </h2>
              </AnimatedSection>

              <AnimatedSection variant="fadeUp" delay={0.2}>
                <p className="text-zinc-600 leading-relaxed mb-4">
                  I&apos;m a performance marketing professional with experience in SaaS
                  product-based businesses, skilled in campaign execution, social media management,
                  SEO optimization, CRM insights, and brand communication.
                </p>
                <p className="text-zinc-600 leading-relaxed mb-8">
                  From coordinating digital marketing projects at Digitize to executing
                  growth-focused initiatives at Applycup, my strength is bridging the gap
                  between strategy and execution — turning data into decisions and campaigns
                  into growth.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <Button onClick={() => setAboutOpen(true)}>
                  Read Full Bio <ArrowRight size={16} className="ml-2" />
                </Button>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* ─── EXPERIENCE MARQUEE ─── */}
      <section className="py-10 overflow-hidden border-y border-zinc-100 bg-zinc-50">
        <div className="animate-marquee flex whitespace-nowrap gap-12">
          {[...Array(2)].map((_, setIdx) => (
            <div key={setIdx} className="flex gap-12 items-center">
              <span className="text-2xl md:text-3xl font-serif font-bold text-zinc-200">
                SEO Optimization
              </span>
              <span className="text-zinc-300">◆</span>
              <span className="text-2xl md:text-3xl font-serif font-bold text-zinc-200">
                Performance Marketing
              </span>
              <span className="text-zinc-300">◆</span>
              <span className="text-2xl md:text-3xl font-serif font-bold text-zinc-200">
                Brand Strategy
              </span>
              <span className="text-zinc-300">◆</span>
              <span className="text-2xl md:text-3xl font-serif font-bold text-zinc-200">
                Social Media
              </span>
              <span className="text-zinc-300">◆</span>
              <span className="text-2xl md:text-3xl font-serif font-bold text-zinc-200">
                Content Marketing
              </span>
              <span className="text-zinc-300">◆</span>
              <span className="text-2xl md:text-3xl font-serif font-bold text-zinc-200">
                Google Ads
              </span>
              <span className="text-zinc-300">◆</span>
              <span className="text-2xl md:text-3xl font-serif font-bold text-zinc-200">
                Meta Ads
              </span>
              <span className="text-zinc-300">◆</span>
              <span className="text-2xl md:text-3xl font-serif font-bold text-zinc-200">
                Email Marketing
              </span>
              <span className="text-zinc-300">◆</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CTA / CONTACT ─── */}
      <section
        id="contact"
        className="py-32 px-6 lg:px-16 xl:px-24 bg-zinc-950 text-white relative overflow-hidden"
      >
        {/* Background orbs */}
        <div className="pointer-events-none absolute top-0 left-1/4 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-emerald-900/20 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-violet-900/20 to-transparent blur-3xl" />

        <div className="relative max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <span className="text-sm font-medium text-zinc-500 tracking-widest uppercase mb-6 block">
              Let&apos;s Work Together
            </span>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-8">
              Ready to build a brand
              <br />
              that{" "}
              <span className="italic font-normal text-zinc-400">
                actually works?
              </span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto mb-12 leading-relaxed">
              Whether you need a full brand sprint or ongoing marketing support,
              I&apos;m here to make your startup unforgettable.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <LinkButton
              href="mailto:shubhammajagtap@gmail.com"
              size="lg"
              className="bg-white text-zinc-900 hover:bg-zinc-200 text-base"
            >
              <Mail size={18} className="mr-2" />
              Start a Conversation
            </LinkButton>
            <LinkButton
              href="tel:+917972802869"
              variant="outline"
              size="lg"
              className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:border-zinc-600 text-base"
            >
              <Phone size={18} className="mr-2" />
              Book a Call
            </LinkButton>
          </AnimatedSection>

          {/* Contact details */}
          <AnimatedSection delay={0.3}>
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-zinc-500">
              <a
                href="mailto:shubhammajagtap@gmail.com"
                className="flex items-center gap-2 hover:text-white transition-colors no-underline text-zinc-500"
              >
                <Mail size={14} /> shubhammajagtap@gmail.com
              </a>
              <a
                href="tel:+917972802869"
                className="flex items-center gap-2 hover:text-white transition-colors no-underline text-zinc-500"
              >
                <Phone size={14} /> +91 7972802869
              </a>
              <span className="flex items-center gap-2">
                <MapPin size={14} /> Pune, India
              </span>
              <a
                href="https://www.linkedin.com/in/shubham-jagtap-5803632a9/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors no-underline text-zinc-500"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="py-8 px-6 lg:px-16 xl:px-24 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg font-bold text-zinc-900">
              Shubham Jagtap
            </span>
            <span className="text-sm text-zinc-400">
              © {new Date().getFullYear()}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/in/shubham-jagtap-5803632a9/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors no-underline flex items-center gap-1"
            >
              LinkedIn <ExternalLink size={12} />
            </a>
            <a
              href="mailto:shubhammajagtap@gmail.com"
              className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors no-underline"
            >
              Email
            </a>
            <a
              href="tel:+917972802869"
              className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors no-underline"
            >
              Phone
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
