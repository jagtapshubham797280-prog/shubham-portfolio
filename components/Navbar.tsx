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
        { label: "About", href: "#about" },
        { label: "Projects", href: "#work" },
        { label: "Experience", href: "#about" },
        { label: "Skills", href: "#skills" },
        { label: "Tools", href: "#tools" },
        { label: "Contact", href: "#contact" },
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
                    {/* Brand (Left) */}
                    <a href="#" className="no-underline z-50">
                        <h1 className="font-serif text-xl font-bold tracking-tight text-zinc-900 md:text-2xl">
                            Shubham Jagtap
                            <span className="block text-xs font-sans font-normal tracking-[0.2em] uppercase text-zinc-500 mt-0.5">
                                Brand & Digital Marketing
                            </span>
                        </h1>
                    </a>

                    {/* Nav Links (Right) */}
                    <nav className="hidden items-center gap-1 md:flex">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="rounded-full px-4 py-2 text-xs font-medium text-zinc-600 transition-all duration-300 hover:bg-zinc-100 hover:text-zinc-900 no-underline"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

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
                                    Let&apos;s Connect
                                </LinkButton>
                                <LinkButton
                                    href="https://www.linkedin.com/in/shubham-jagtap-5803632a9/"
                                    variant="outline"
                                    size="lg"
                                    isExternal
                                    onClick={() => setMobileOpen(false)}
                                >
                                    View LinkedIn
                                </LinkButton>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
