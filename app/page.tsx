"use client";

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { AboutModal } from "@/components/AboutModal";
import CreativeWorkModal from "@/components/CreativeWorkModal";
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
  Palette,
  Megaphone,
  Smartphone,
  BarChart3,
  Terminal,
  FileText,
} from "lucide-react";
import NextImage from "next/image";
import {
  SiCanva,
  SiFigma,
  SiAffinity,
  SiMeta,
  SiLinkedin,
  SiGoogleads,
  SiInstagram,
  SiFacebook,
  SiX,
  SiGooglesearchconsole,
  SiGoogleadsense,
  SiSemrush,
  SiHubspot,
  SiTiktok,
  SiSnapchat,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { FaMicrosoft } from "react-icons/fa";
import { Rocket } from "lucide-react"; // For Antigravity fallback

const industries = [
  { label: "Ads", color: "#8b5cf6" },
  { label: "SaaS", color: "#ec4899" },
  { label: "AI", color: "#ef4444" },
  { label: "Martech", color: "#10b981" },
  { label: "PR", color: "#06b6d4" },
];

const projects = [
  {
    title: "Hirex i",
    category: "Brand Positioning & Digital Structuring",
    image: "/hirexit_cropped.png",
    description: "Developed and executed brand positioning, content strategy, and digital structure.",
    url: "https://www.hirexit.com/",
    gradient: "bg-gradient-to-br from-blue-900/90 via-slate-900/85 to-zinc-900/80",
  },
  {
    title: "Hirex REC",
    category: "Product Branding & Go To Market Execution",
    image: "/hirex_ai_cropped.png",
    description: "Product branding and go to market execution for an AI-powered recruitment platform.",
    url: "https://hirexit.ai/",
    gradient: "bg-gradient-to-br from-emerald-900/90 via-teal-900/85 to-zinc-900/80",
  },
  {
    title: "Hintal",
    category: "Brand Visibility & Digital Infrastructure",
    image: "/hintal_cropped.png",
    description: "Building brand visibility and robust digital infrastructure for a global consulting firm.",
    url: "https://www.hintal.com/",
    gradient: "bg-gradient-to-br from-purple-900/90 via-indigo-900/85 to-zinc-900/80",
  },
];

const blogs = [
  {
    title: "The Hiring Problem Nobody Talks About",
    category: "AI & Future of Work",
    image: "/hiring_ai_blog_cover.png",
    description: "Every year, companies lose billions not because they can't find IT talent, but because the process of finding it is fundamentally broken. Real data. Real industries. Real solutions.",
    url: "https://www.linkedin.com/pulse/hiring-problem-nobody-talks-how-ai-finally-solving-hirex-it-c6eff",
    gradient: "bg-gradient-to-br from-blue-900/90 via-cyan-900/85 to-zinc-900/80",
  },
  {
    title: "Recruitment Automation",
    category: "Thought Leadership & Content Strategy",
    image: "/recruitment_automation.png",
    description: "Sharing insights on how automation can optimize recruitment funnels and improve talent acquisition efficiency.",
    url: "https://www.linkedin.com/posts/ai-selekt_recruitment-hiring-talentacquisition-activity-7399401534221860864-AWOW?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEpE8XABHBdPJcSKaBJEMy9LPV8OvWMIEVA",
    gradient: "bg-gradient-to-br from-orange-900/90 via-red-900/85 to-zinc-900/80",
  },
];

const socialMedia = {
  instagram: [
    { handle: "@aiselekt", url: "https://www.instagram.com/aiselekt" },
    { handle: "@applycup", url: "https://www.instagram.com/applycup" },
  ],
  linkedin: [
    { name: "Applycup", url: "https://www.linkedin.com/company/applycup" },
    { name: "AI Selekt", url: "https://www.linkedin.com/company/aiselekt" },
  ],
};

const tools = [
  {
    category: "Creative & Design",
    icon: Palette,
    items: [
      { name: "Canva", icon: SiCanva },
      { name: "Figma", icon: SiFigma },
      { name: "Affinity", icon: SiAffinity },
    ],
  },
  {
    category: "Digital Marketing",
    icon: Megaphone,
    items: [
      { name: "Meta Ads Manager", icon: SiMeta },
      { name: "LinkedIn Ads", icon: SiLinkedin },
      { name: "Google Ads", icon: SiGoogleads },
      { name: "TikTok Ads", icon: SiTiktok },
      { name: "Snapchat Ads", icon: SiSnapchat },
    ],
  },
  {
    category: "Social Media",
    icon: Smartphone,
    items: [
      { name: "Instagram", icon: SiInstagram },
      { name: "Facebook", icon: SiFacebook },
      { name: "LinkedIn", icon: SiLinkedin },
      { name: "Twitter (X)", icon: SiX },
    ],
  },
  {
    category: "SEO, Analytics & CRM",
    icon: BarChart3,
    items: [
      { name: "Google Search Console", icon: SiGooglesearchconsole },
      { name: "Google AdSense", icon: SiGoogleadsense },
      { name: "SEMrush", icon: SiSemrush },
      { name: "HubSpot", icon: SiHubspot },
    ],
  },
  {
    category: "Technical & Workflow",
    icon: Terminal,
    items: [
      { name: "VS Code", icon: VscVscode },
      { name: "Antigravity", icon: Rocket },
    ],
  },
  {
    category: "Reporting",
    icon: FileText,
    items: [
      { name: "Microsoft Word", icon: FaMicrosoft },
      { name: "Microsoft PowerPoint", icon: FaMicrosoft },
      { name: "Microsoft Excel", icon: FaMicrosoft },
    ],
  },
];



const skills = [
  {
    category: "Digital Marketing Skills",
    items: [
      "Social Media Marketing",
      "Content Creation & Planning",
      "SEO (Search Engine Optimization)",
      "SEM / Google Ads",
      "Meta Ads",
      "Email Marketing",
      "Google Analytics / GA4",
      "Content Calendar Management",
    ],
  },
  {
    category: "Brand Management Skills",
    items: [
      "Brand Strategy & Positioning",
      "Brand Identity Development",
      "Tone of Voice & Messaging",
      "Competitor & Market Research",
      "Campaign Planning & Execution",
      "Audience & Consumer Insights",
    ],
  },
  {
    category: "Soft Skills",
    items: [
      "Storytelling",
      "Creative Thinking",
      "Data Driven Decision Making",
      "Project Management",
      "Cross functional Collaboration",
    ],
  },
];





export default function Home() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [creativeOpen, setCreativeOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);

  return (
    <>
      <Navbar />
      <AboutModal isOpen={aboutOpen} onClose={() => setAboutOpen(false)} />
      <CreativeWorkModal isOpen={creativeOpen} onClose={() => setCreativeOpen(false)} />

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
            <AnimatedSection as="h2" variant="fadeUp" className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[6rem] font-bold leading-[0.95] tracking-tight text-zinc-900 mb-8">
              Good ideas are worthless
              <br />
              without <span className="text-zinc-400">structure.</span>

            </AnimatedSection>

            <AnimatedSection
              variant="fadeUp"
              delay={0.4}
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mt-8"
            >
              <p className="text-sm text-zinc-500 max-w-xs leading-relaxed">
                I work at the intersection of brand strategy and marketing execution, bringing structure to every idea.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                {industries.map((ind) => (
                  <Badge key={ind.label} label={ind.label} color={ind.color} />
                ))}
              </div>
            </AnimatedSection>
          </StaggerContainer>

        </div>

        {/* Scroll indicator — anchored to the bottom of the full hero section */}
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
      </motion.section>

      {/* ─── ABOUT PREVIEW ─── */}
      <section id="about" className="py-24 px-6 lg:px-16 xl:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
            {/* Left: Photo/gradient */}
            <AnimatedSection variant="slideLeft" className="h-full">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-zinc-100 shadow-2xl group">
                <NextImage
                  src="/20250321_093203.jpg"
                  alt="Shubham Jagtap"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                
                {/* Visual Overlays for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/20 via-transparent to-transparent opacity-60" />

                {/* Floating badges - Restored to previous style */}
                <div className="absolute top-8 left-8 rounded-xl bg-white/80 backdrop-blur-sm p-3 shadow-lg">
                  <p className="text-xs font-semibold text-zinc-900">📍 Pune, India</p>
                </div>

                <div className="absolute top-1/3 right-6 rounded-xl bg-zinc-900/90 backdrop-blur-sm p-3 shadow-lg">
                  <p className="text-xs font-semibold text-white">🚀 Digital Marketer</p>
                </div>
                
                {/* Subtle border overlay */}
                <div className="absolute inset-0 rounded-3xl border border-black/5 pointer-events-none" />
              </div>
            </AnimatedSection>

            {/* Right: Content */}
            <div>
              <AnimatedSection variant="slideRight">
                <span className="text-sm font-medium text-zinc-400 tracking-widest uppercase mb-4 block">
                  About Me
                </span>
                <h2 className="font-serif text-4xl md:text-5xl font-bold leading-[1.1] text-zinc-900 mb-6">
                  Brand strategy.
                  <br />
                  <span className="text-zinc-400">Execution.</span>
                  <br />
                  Growth.
                </h2>
              </AnimatedSection>

              <AnimatedSection variant="fadeUp" delay={0.2}>
                <p className="text-zinc-600 leading-relaxed mb-4">
                  I take products from idea → positioning → execution → growth.
                  Currently a Paid Media Executive at DVIO Digital and previously at Amura Marketing Technologies and Applycup (SaaS).
                  I combine paid media strategy, market research, and performance analysis to drive measurable digital growth across EdTech, SaaS, and B2B/B2C brands.
                </p>
                <p className="text-zinc-600 leading-relaxed mb-8">
                  My work spans full-funnel performance marketing across Google, Meta, LinkedIn, and TikTok Ads,
                  international market expansion, SEO, and brand strategy. I don&apos;t just run ads, I build structured systems that scale them.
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


      {/* ─── PORTFOLIO GRID ─── */}
      <section id="work" className="py-24 px-6 lg:px-16 xl:px-24">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-900 leading-tight">
              Featured
              <br />
              <span className="text-zinc-400">Projects</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <AnimatedSection
                key={project.title}
                variant="fadeUp"
                delay={i * 0.1}
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block no-underline"
                >
                  <motion.div
                    className="group relative overflow-hidden rounded-2xl cursor-pointer bg-zinc-900"
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                      <NextImage
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className={`absolute inset-0 z-10 ${project.gradient}`} />

                      <div className="absolute inset-0 p-8 flex flex-col justify-between z-20">


                        {/* Content overlay */}
                        <div>
                          <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm mb-2 border border-white/10">
                            {project.category}
                          </span>
                          <h3 className="text-xl font-bold text-white mb-1 drop-shadow-sm">
                            {project.title}
                          </h3>
                          <p className="text-sm text-zinc-200 leading-relaxed drop-shadow-sm line-clamp-2">
                            {project.description}
                          </p>
                        </div>
                      </div>

                      {/* Hover shimmer */}
                      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-500 z-30" />

                      {/* Arrow + Visit site indicator */}
                      <div className="absolute top-6 right-6 z-30 rounded-full bg-white/20 px-3 py-2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 backdrop-blur-sm flex items-center gap-1.5">
                        <span className="text-xs font-medium text-white">Visit</span>
                        <ExternalLink size={14} className="text-white" />
                      </div>
                    </div>
                  </motion.div>
                </a>
              </AnimatedSection>
            ))}
          </div>

          {/* ─── BLOG & CREATIVE WORK SECTION ─── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-24">

            {/* Left: Blog */}
            <div>
              <AnimatedSection className="mb-8">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-zinc-900">
                  Blog <span className="text-zinc-400 font-normal italic text-lg align-middle">Must Read</span>
                </h2>
              </AnimatedSection>

              <div className="flex flex-col gap-6">
                {blogs.map((blog, i) => (
                  <AnimatedSection
                    key={blog.title}
                    variant="fadeUp"
                    delay={i * 0.1}
                  >
                    <a
                      href={blog.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block no-underline"
                    >
                      <motion.div
                        className="group relative overflow-hidden rounded-2xl cursor-pointer bg-zinc-900 h-full"
                        whileHover={{ y: -6 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        <div className="relative aspect-[2/1] w-full overflow-hidden rounded-2xl">
                          <NextImage
                            src={blog.image}
                            alt={blog.title}
                            fill
                            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className={`absolute inset-0 z-10 ${blog.gradient}`} />

                          <div className="absolute inset-0 p-6 flex flex-col justify-between z-20">
                            {/* Content overlay */}
                            <div>
                              <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm mb-2 border border-white/10">
                                {blog.category}
                              </span>
                              <h3 className="text-xl font-bold text-white mb-1 drop-shadow-sm">
                                {blog.title}
                              </h3>
                              <p className="text-sm text-zinc-200 leading-relaxed drop-shadow-sm line-clamp-2">
                                {blog.description}
                              </p>
                            </div>
                          </div>

                          {/* Hover shimmer */}
                          <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-500 z-30" />

                          {/* Arrow + Visit site indicator */}
                          <div className="absolute top-6 right-6 z-30 rounded-full bg-white/20 px-3 py-2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 backdrop-blur-sm flex items-center gap-1.5">
                            <span className="text-xs font-medium text-white">Read Post</span>
                            <ExternalLink size={14} className="text-white" />
                          </div>
                        </div>
                      </motion.div>
                    </a>
                  </AnimatedSection>
                ))}
              </div>
            </div>

            {/* Right: Creative Work */}
            <div>
              <AnimatedSection className="mb-8 flex justify-between items-end relative">
                <div className="relative inline-flex items-center gap-4">
                  <h2 className="font-serif text-3xl md:text-4xl font-bold text-zinc-900">
                    Creative <span className="text-zinc-400 font-normal italic text-lg align-middle">Must Explore</span>
                  </h2>
                  
                  {/* Hand-sketched arrow - positioned relatively with a left margin to avoid overlap */}
                  <motion.div 
                    initial={{ opacity: 0, x: -10, y: -5, rotate: -5 }}
                    whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
                    transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
                    className="hidden lg:block pointer-events-none select-none absolute -right-24 bottom-0 translate-y-1/2"
                  >
                    <svg width="100" height="60" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-zinc-300">
                      <path 
                        d="M10 10C25 10 45 15 55 40M55 40L48 37M55 40L53 32" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        className="opacity-70"
                      />
                      <text x="5" y="55" className="text-[10px] font-sans italic fill-zinc-400 uppercase tracking-widest font-medium">worth clicking</text>
                    </svg>
                  </motion.div>
                </div>
              </AnimatedSection>

              <AnimatedSection variant="fadeUp" delay={0.2}>
                <motion.div
                  onClick={() => setCreativeOpen(true)}
                  className="group relative overflow-hidden rounded-2xl cursor-pointer bg-zinc-900 h-full aspect-[2/1] border border-white/5 ring-1 ring-white/10 hover:ring-pink-500/30 transition-all duration-500 shadow-[0_0_20px_rgba(236,72,153,0.05)] hover:shadow-[0_0_30px_rgba(236,72,153,0.15)]"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  {/* Background Collage or placeholder */}
                  <div className="absolute inset-0 grid grid-cols-2 gap-1 p-1 opacity-60">
                    <div className="relative bg-zinc-800/50 rounded-lg overflow-hidden">
                      <NextImage src="/hirex_i.png" alt="Logo" fill className="object-contain p-4 mix-blend-overlay" />
                    </div>
                    <div className="relative bg-zinc-800/50 rounded-lg overflow-hidden">
                      <NextImage src="/wait no more..png" alt="Flyer" fill className="object-cover opacity-80 mix-blend-overlay" />
                    </div>
                    <div className="relative bg-zinc-800/50 rounded-lg overflow-hidden col-span-2">
                      <NextImage src="/projects/Introducing AI SELEKT_hd (2).mp4" alt="Video Placeholder" fill className="object-cover opacity-60 mix-blend-overlay" unoptimized /> {/* Using video as image placeholder if possible or just rely on gradient */}
                    </div>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-br from-pink-900/90 via-rose-900/85 to-zinc-900/80 z-10" />

                  <div className="absolute inset-0 p-6 flex flex-col justify-between z-20">
                    <div>
                      <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm mb-2 border border-white/10">
                        Design & Media
                      </span>
                      <h3 className="text-xl font-bold text-white mb-1 drop-shadow-sm">
                        Creative Portfolio
                      </h3>
                      <p className="text-sm text-zinc-200 leading-relaxed drop-shadow-sm">
                        A curated collection of brand identities, marketing collateral, flyers, and video campaigns.
                      </p>
                      <p className="text-xs text-zinc-300/80 leading-relaxed mt-3 drop-shadow-sm">
                        60+ social media creatives, ads, brochures, logo's and decks created. For a deeper look at my work, check{" "}
                        <a
                          href="https://www.instagram.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="underline underline-offset-2 text-white/80 hover:text-white"
                        >
                          Instagram
                        </a>{" "}
                        &amp;{" "}
                        <a
                          href="https://www.linkedin.com/in/shubham-jagtap-5803632a9/"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="underline underline-offset-2 text-white/80 hover:text-white"
                        >
                          LinkedIn
                        </a>
                        .
                      </p>
                    </div>
                  </div>

                  {/* Hover shimmer */}
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-500 z-30" />

                  {/* Arrow + Open indicator */}
                  <div className="absolute top-6 right-6 z-30 rounded-full bg-white/20 px-3 py-2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 backdrop-blur-sm flex items-center gap-1.5">
                    <span className="text-xs font-medium text-white">View Gallery</span>
                    <Palette size={14} className="text-white" />
                  </div>
                </motion.div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>












      {/* ─── SKILLS ─── */}
      <section id="skills" className="py-24 px-6 lg:px-16 xl:px-24 bg-zinc-50 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-zinc-900 leading-tight">
              Skills
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skills.map((skillGroup, i) => (
              <AnimatedSection
                key={skillGroup.category}
                variant="fadeUp"
                delay={i * 0.1}
                className="bg-white p-8 rounded-2xl border border-zinc-100 shadow-sm"
              >
                <h3 className="font-bold text-lg text-zinc-900 mb-6">
                  {skillGroup.category}
                </h3>
                <ul className="space-y-3">
                  {skillGroup.items.map((item) => (
                    <li key={item} className="flex items-center text-zinc-600 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 mr-3" />
                      {item}
                    </li>
                  ))}
                </ul>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TOOLS ─── */}
      <section id="tools" className="py-24 px-6 lg:px-16 xl:px-24">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-zinc-900 leading-tight">
              Tools &
              <br />
              <span className="text-zinc-400">Platforms</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((toolGroup, i) => (
              <AnimatedSection
                key={toolGroup.category}
                variant="fadeUp"
                delay={i * 0.1}
                className="group relative overflow-hidden rounded-2xl bg-zinc-700 border border-zinc-600/50 p-8"
              >
                <div className="absolute top-0 right-0 p-32 bg-gradient-to-br from-zinc-600/50 to-transparent rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                <h3 className="relative font-bold text-lg text-white mb-6 z-10 flex items-center gap-3">
                  <toolGroup.icon size={20} className="text-zinc-300" />
                  {toolGroup.category}
                </h3>
                <div className="relative z-10 flex flex-wrap gap-2">
                  {toolGroup.items.map((item) => (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-zinc-600/70 text-zinc-100 text-xs border border-zinc-500/50 hover:bg-zinc-500 hover:text-white transition-colors"
                    >
                      <item.icon size={14} />
                      {item.name}
                    </span>
                  ))}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SOCIAL MEDIA ─── */}
      <section className="py-24 px-6 lg:px-16 xl:px-24 bg-zinc-50 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Instagram */}
            <AnimatedSection>
              <h3 className="font-serif text-3xl font-bold text-zinc-900 mb-8 flex items-center gap-3">
                <span className="p-2 rounded-lg bg-pink-100 text-pink-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </span>
                Instagram Management
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialMedia.instagram.map((item) => (
                  <a
                    key={item.handle}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-6 bg-white rounded-xl border border-zinc-100 hover:border-zinc-200 shadow-sm hover:shadow-md transition-all group"
                  >
                    <span className="font-medium text-lg text-zinc-900 group-hover:text-pink-600 transition-colors">
                      {item.handle}
                    </span>
                    <ExternalLink size={18} className="text-zinc-400 group-hover:text-pink-600 transition-colors" />
                  </a>
                ))}
              </div>
            </AnimatedSection>

            {/* LinkedIn */}
            <AnimatedSection delay={0.2}>
              <h3 className="font-serif text-3xl font-bold text-zinc-900 mb-8 flex items-center gap-3">
                <span className="p-2 rounded-lg bg-blue-100 text-blue-600">
                  <Linkedin size={24} />
                </span>
                LinkedIn Brand Pages
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialMedia.linkedin.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-6 bg-white rounded-xl border border-zinc-100 hover:border-zinc-200 shadow-sm hover:shadow-md transition-all group"
                  >
                    <span className="font-medium text-zinc-900 group-hover:text-blue-600 transition-colors">
                      {item.name}
                    </span>
                    <ExternalLink size={16} className="text-zinc-400 group-hover:text-blue-600 transition-colors" />
                  </a>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ─── EXPERIENCE MARQUEE ─── */}
      <section className="py-10 overflow-hidden border-y border-zinc-100 bg-zinc-50">
        <div className="animate-marquee flex whitespace-nowrap gap-12">
          {[...Array(2)].map((_, setIdx) => (
            <div key={setIdx} className="flex gap-12 items-center">
              <span className="text-2xl md:text-3xl font-serif font-bold text-zinc-200">
                Strategy before tactics
              </span>
              <span className="text-zinc-300">◆</span>
              <span className="text-2xl md:text-3xl font-serif font-bold text-zinc-200">
                Brand before ads
              </span>
              <span className="text-zinc-300">◆</span>
              <span className="text-2xl md:text-3xl font-serif font-bold text-zinc-200">
                Research-led execution
              </span>
              <span className="text-zinc-300">◆</span>
              <span className="text-2xl md:text-3xl font-serif font-bold text-zinc-200">
                Data-backed decisions
              </span>
              <span className="text-zinc-300">◆</span>
              <span className="text-2xl md:text-3xl font-serif font-bold text-zinc-200">
                Built to grow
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
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] mb-8">
              Let&apos;s Talk Brand & Growth
            </h2>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto mb-12 leading-relaxed">
              I bring a mix of strategy, creativity, and execution to every project.
              Always open to conversations with teams doing meaningful work.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <LinkButton
              href="mailto:shubhammajagtap@gmail.com"
              size="lg"
              className="bg-white text-zinc-900 hover:bg-zinc-200 text-base"
            >
              <Mail size={18} className="mr-2" />
              Let&apos;s Connect
            </LinkButton>
            <LinkButton
              href="https://www.linkedin.com/in/shubham-jagtap-5803632a9/"
              variant="outline"
              size="lg"
              isExternal
              className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:border-zinc-600 text-base"
            >
              <Linkedin size={18} className="mr-2" />
              View LinkedIn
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
