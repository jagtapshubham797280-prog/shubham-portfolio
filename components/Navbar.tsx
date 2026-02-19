"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/cn";
import { Menu, X } from "lucide-react";
import { LinkButton } from "./Button";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { label: "Services", href: "#services" },
        { label: "Work", href: "#work" },
        { label: "About", href: "#about" },
    ];

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
                    scrolled
                        ? "bg-white/80 backdrop-blur-xl border-b border-zinc-200/50 shadow-sm"
                        : "bg-transparent"
                )}
            >
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
                    {/* Left nav links */}
                    <nav className="hidden items-center gap-1 md:flex">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="rounded-full px-4 py-2 text-sm font-medium text-zinc-600 transition-all duration-300 hover:bg-zinc-100 hover:text-zinc-900 no-underline"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Center brand */}
                    <a
                        href="#"
                        className="absolute left-1/2 -translate-x-1/2 no-underline"
                    >
                        <h1 className="text-center font-serif text-xl font-bold tracking-tight text-zinc-900 md:text-2xl">
                            Shubham Jagtap
                            <span className="block text-xs font-sans font-normal tracking-[0.2em] uppercase text-zinc-500 mt-0.5">
                                Digital Marketing
                            </span>
                        </h1>
                    </a>

                    {/* Right CTA */}
                    <div className="hidden items-center gap-3 md:flex">
                        <span className="inline-flex items-center gap-2 text-sm text-zinc-600">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                            </span>
                            Available for projects
                        </span>
                        <LinkButton href="#contact" size="sm">
                            Let&apos;s Begin
                        </LinkButton>
                        <LinkButton href="mailto:shubhammajagtap@gmail.com" variant="outline" size="sm">
                            Book a Call
                        </LinkButton>
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        className="relative z-50 md:hidden p-2 text-zinc-900"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </motion.header>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 bg-white pt-24 px-8 md:hidden"
                    >
                        <nav className="flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="text-2xl font-semibold text-zinc-900 py-3 border-b border-zinc-100 no-underline"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <div className="mt-6 flex flex-col gap-3">
                                <LinkButton href="#contact" size="lg" onClick={() => setMobileOpen(false)}>
                                    Let&apos;s Begin
                                </LinkButton>
                                <LinkButton
                                    href="mailto:shubhammajagtap@gmail.com"
                                    variant="outline"
                                    size="lg"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    Book a Call
                                </LinkButton>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
