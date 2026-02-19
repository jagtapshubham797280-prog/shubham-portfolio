"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import Image from "next/image";

interface AboutModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
    const socialLinks = [
        { label: "LinkedIn", href: "https://www.linkedin.com/in/shubham-jagtap-5803632a9/" },
        { label: "Instagram", href: "#" },
        { label: "Email", href: "mailto:shubhammajagtap@gmail.com" },
    ];

    const skills = [
        "SEO", "Social Media Marketing", "Performance Marketing",
        "Google Ads", "Meta Ads", "LinkedIn Ads",
        "Content Creation", "Market Research", "CRM",
        "WordPress", "Email Marketing", "Canva",
        "Figma", "Affinity"
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
                    />
                    {/* Modal panel */}
                    <motion.div
                        initial={{ x: "100%", opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: "100%", opacity: 0 }}
                        transition={{ type: "spring", damping: 30, stiffness: 300 }}
                        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-2xl overflow-y-auto bg-white shadow-2xl"
                    >
                        <div className="p-8 md:p-12">
                            {/* Header */}
                            <div className="flex items-start justify-between mb-10">
                                <h2 className="font-serif text-3xl font-bold text-zinc-900">
                                    About
                                </h2>
                                <div className="flex items-center gap-4">
                                    {socialLinks.map((link) => (
                                        <a
                                            key={link.label}
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors no-underline"
                                        >
                                            {link.label}
                                        </a>
                                    ))}
                                    <button
                                        onClick={onClose}
                                        className="rounded-full border border-zinc-200 p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 transition-all cursor-pointer"
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                            </div>

                            <div className="grid gap-10 md:grid-cols-2">
                                {/* Left: Bio */}
                                <div>
                                    <h3 className="font-serif text-2xl md:text-3xl font-bold leading-snug text-zinc-900 mb-6">
                                        Performance marketing professional with a passion for brand growth.
                                        <br />
                                        Fast, hands-on, results-driven.
                                    </h3>

                                    <div className="space-y-4 text-zinc-600 leading-relaxed text-[15px]">
                                        <p>
                                            I&apos;m a performance marketing professional based in Pune with experience in SaaS,
                                            product-based businesses, and early-stage startups. I specialize in campaign execution,
                                            social media management, SEO optimization, CRM insights, and brand communication.
                                        </p>
                                        <p>
                                            From coordinating digital marketing projects across multiple teams at Digitize to
                                            conducting comprehensive market research at Applycup, I bring a scrappy, hands-on
                                            approach to every engagement. I believe in data-driven decisions, creative storytelling,
                                            and building brands that resonate.
                                        </p>
                                        <p>
                                            My strength is bridging the gap between strategy and execution — I&apos;m as comfortable
                                            crafting a brand positioning document as I am optimizing ad campaigns in Google Ads
                                            or Meta Business Suite.
                                        </p>
                                    </div>

                                    {/* Skills */}
                                    <div className="mt-8">
                                        <div className="flex items-center gap-2 mb-4">
                                            <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                                            <span className="text-sm font-semibold text-zinc-900">Skills & Tools</span>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {skills.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-100 transition-colors"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Right: Image */}
                                <div className="relative">
                                    <div className="aspect-[3/4] relative rounded-2xl overflow-hidden bg-gradient-to-br from-zinc-100 to-zinc-200">
                                        <Image
                                            src="/about-photo.jpg"
                                            alt="Shubham Jagtap"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Certifications */}
                            <div className="mt-12 pt-8 border-t border-zinc-100">
                                <h4 className="text-sm font-semibold text-zinc-900 mb-4">Certifications</h4>
                                <div className="space-y-2 text-sm text-zinc-600">
                                    <p>→ AI & Performance-Driven Digital Marketing Training – Digital Trainee 2025</p>
                                    <p>→ Graphics & Video Editing Using Canva Program</p>
                                    <p>→ Website Design Using WordPress Program</p>
                                </div>
                            </div>

                            {/* Languages */}
                            <div className="mt-8 pt-8 border-t border-zinc-100">
                                <h4 className="text-sm font-semibold text-zinc-900 mb-4">Languages</h4>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { lang: "English", level: 90 },
                                        { lang: "Hindi", level: 95 },
                                        { lang: "Marathi", level: 100 },
                                        { lang: "German", level: 40 },
                                    ].map((item) => (
                                        <div key={item.lang} className="space-y-1.5">
                                            <span className="text-sm text-zinc-700 font-medium">{item.lang}</span>
                                            <div className="h-1.5 w-full rounded-full bg-zinc-100 overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${item.level}%` }}
                                                    transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                                                    className="h-full rounded-full bg-zinc-900"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
