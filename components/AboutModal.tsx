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

    const experience = [
        {
            role: "Trainee - Paid Media",
            company: "Amura Marketing Technologies",
            period: "May 2026 to Present",
            description:
                "Gaining hands-on experience in a dynamic learning environment to cultivate expertise in paid media and analytics. Collaborating with cross-functional teams and leveraging constructive performance feedback to develop essential skills and knowledge for the performance marketing industry.",
        },
        {
            role: "Digital Marketing Executive",
            company: "Applycup",
            period: "Nov 2025 to May 2026",
            description:
                "Conducted in depth market and user research for a SaaS product, analyzing customer pain points, competitor positioning, pricing strategies, and market trends to support product marketing decisions. Managed social media presence across platforms, creating and scheduling content to build brand awareness and drive audience engagement. Executed growth focused marketing initiatives across paid campaigns, organic channels, and content led strategies to drive user acquisition and engagement.",
        },
        {
            role: "Digital Marketing Intern",
            company: "Digitize",
            period: "Jun 2025 to Sep 2025",
            description:
                "Coordinated and supported digital marketing projects across multiple teams, ensuring seamless communication through CRM platforms. Assisted in campaign planning, implementation, and performance monitoring to optimize marketing outcomes. Gained hands on exposure to SEO, social media management, paid ad campaigns, and CRM tools for lead tracking and campaign data analysis.",
        },
    ];

    const education = [
        {
            degree: "B.Sc. in Agriculture",
            institution: "VMNKV Parbhani",
            period: "2021 to 2025 | CGPA: 7.6",
            description:
                "Applied marketing thinking to real agricultural products, worked on product marketing strategies, designed branding and promotional plans for food products during UG projects.",
        },
    ];

    const certificationsList = [
        {
            name: "Master in AI & Performance Driven Practical Digital Marketing",
            issuer: "Digital Trainee",
            year: "2025",
        },
        {
            name: "Graphics & Video Editing Using Canva",
            issuer: "Canva Program",
            year: null,
        },
        {
            name: "Website Design Using WordPress",
            issuer: "WordPress Program",
            year: null,
        },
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

                            <div>
                                <h3 className="font-serif text-2xl md:text-3xl font-bold leading-snug text-zinc-900 mb-6">
                                    Brand strategist. Digital marketer.
                                    <br />
                                    System builder.
                                </h3>

                                <div className="space-y-4 text-zinc-600 leading-relaxed text-[15px]">
                                    <p>
                                        My name is Shubham Jagtap. I am a Brand & Digital Marketing professional based in Pune,
                                        currently driving growth at Applycup (SaaS) and previously at Digitize.
                                    </p>
                                    <p>
                                        I don’t just "do marketing", I build systems that take a brand from an idea to a market leader.
                                        My scope goes beyond campaigns; I handle brand strategy, user research, performance marketing,
                                        content ecosystems, and technical growth infrastructure.
                                    </p>
                                    <p>
                                        I believe the best marketing happens at the intersection of deep customer empathy and
                                        rigorous data execution. Whether it&apos;s crafting a brand&apos;s voice or optimizing a
                                        conversion funnel, I bring a full stack approach to growth.
                                    </p>
                                </div>
                            </div>

                            {/* Experience */}
                            <div className="mt-12 pt-8 border-t border-zinc-100">
                                <h4 className="text-sm font-semibold text-zinc-900 mb-6">Experience</h4>
                                <div className="space-y-8">
                                    {experience.map((job, i) => (
                                        <div key={i} className="relative pl-6 border-l border-zinc-200">
                                            <div className="absolute top-1.5 left-[-5px] w-2.5 h-2.5 rounded-full bg-zinc-300 border-2 border-white" />
                                            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-1">
                                                <h5 className="font-bold text-zinc-900 text-[15px]">{job.role}</h5>
                                                <span className="text-xs font-medium text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded-full">
                                                    {job.period}
                                                </span>
                                            </div>
                                            <div className="text-sm font-medium text-zinc-700 mb-2">{job.company}</div>
                                            <p className="text-sm text-zinc-600 leading-relaxed">
                                                {job.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Education */}
                            <div className="mt-12 pt-8 border-t border-zinc-100">
                                <h4 className="text-sm font-semibold text-zinc-900 mb-6">Education</h4>
                                <div className="space-y-8">
                                    {education.map((edu, i) => (
                                        <div key={i} className="relative pl-6 border-l border-zinc-200">
                                            <div className="absolute top-1.5 left-[-5px] w-2.5 h-2.5 rounded-full bg-zinc-300 border-2 border-white" />
                                            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-1">
                                                <h5 className="font-bold text-zinc-900 text-[15px]">{edu.degree}</h5>
                                                <span className="text-xs font-medium text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded-full">
                                                    {edu.period}
                                                </span>
                                            </div>
                                            <div className="text-sm font-medium text-zinc-700 mb-2">{edu.institution}</div>
                                            <p className="text-sm text-zinc-600 leading-relaxed">
                                                {edu.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Certifications */}
                            <div className="mt-12 pt-8 border-t border-zinc-100">
                                <h4 className="text-sm font-semibold text-zinc-900 mb-4">Certifications</h4>
                                <div className="space-y-3">
                                    {certificationsList.map((cert, i) => (
                                        <div key={i} className="p-4 rounded-xl bg-zinc-50 border border-zinc-100">
                                            <h5 className="font-bold text-zinc-900 text-sm mb-1">{cert.name}</h5>
                                            <div className="flex justify-between items-center text-xs text-zinc-500">
                                                <span>{cert.issuer}</span>
                                                {cert.year && <span>{cert.year}</span>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Languages */}
                            <div className="mt-8 pt-8 border-t border-zinc-100">
                                <h4 className="text-sm font-semibold text-zinc-900 mb-4">Languages</h4>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { lang: "English", level: 100 },
                                        { lang: "Hindi", level: 95 },
                                        { lang: "Marathi", level: 100 },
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
