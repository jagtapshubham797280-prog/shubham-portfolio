"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/Badge";

interface CreativeWorkModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CreativeWorkModal({ isOpen, onClose }: CreativeWorkModalProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl flex flex-col"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 transition-colors z-50 text-zinc-600"
                        >
                            <X size={20} />
                        </button>

                        <div className="p-8 md:p-12">
                            <h2 className="font-serif text-3xl md:text-4xl font-bold text-zinc-900 mb-2">
                                Creative Work
                            </h2>
                            <p className="text-zinc-500 mb-10"> A collection of brand identities, marketing materials, and video campaigns.</p>

                            {/* Video */}
                            <div className="mb-12">
                                <h3 className="text-xl font-bold text-zinc-900 mb-6 border-b border-zinc-100 pb-2">Video Campaigns</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="flex flex-col gap-4">
                                        <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-zinc-100 shadow-lg">
                                            <video
                                                autoPlay
                                                muted
                                                loop
                                                playsInline
                                                controls
                                                className="w-full h-full object-cover"
                                                src="/Hirex REC Intro 4.mp4"
                                            />
                                            <div className="absolute top-4 left-4 z-10">
                                                <Badge label="Recent Creation" color="#10b981" className="bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-emerald-100 shadow-sm" />
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-zinc-900 mb-1">Hirex REC, High-Energy Brand Intro</h4>
                                            <p className="text-sm text-zinc-500 mb-2">Tool: Canva & AI | Script Type: Brand Hook & Speed</p>
                                            <p className="text-sm text-zinc-600 leading-relaxed italic border-l-2 border-zinc-100 pl-3">
                                                 "A fast-paced, high-impact introduction designed to communicate the future of AI recruitment in seconds."
                                            </p>
                                            <p className="text-sm text-zinc-600 leading-relaxed mt-2">
                                                Developed this dynamic intro to enhance brand recognition across LinkedIn and Instagram. Focused on aggressive transitions and clear value propositions to drive immediate engagement.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-zinc-100 shadow-lg">
                                            <video
                                                controls
                                                className="w-full h-full object-cover"
                                                src="/projects/Introducing AI SELEKT_hd (2).mp4"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-zinc-900 mb-1">AI Selekt, Feature Awareness Video</h4>
                                            <p className="text-sm text-zinc-500 mb-2">Tool: Canva | Script Type: Feature Awareness</p>
                                            <p className="text-sm text-zinc-600 leading-relaxed">
                                                Created a short-form video to highlight key product features of AI Selekt, designed to educate the audience and drive product understanding. The video received positive feedback for its clear messaging and clean visual presentation.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-zinc-100 shadow-lg">
                                            <video
                                                controls
                                                className="w-full h-full object-cover"
                                                src="/projects/Transform Your Hiring with HireX (3).mp4"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-zinc-900 mb-1">Hirex REC, Brand Story Video</h4>
                                            <p className="text-sm text-zinc-500 mb-2">Tool: Google Vids | Script Type: Storytelling & Challenge Solution</p>
                                            <p className="text-sm text-zinc-600 leading-relaxed">
                                                Developed a narrative-driven video for Hirex REC, communicating the brand&apos;s core challenges and how their product solves them. The storytelling approach resonated well with the audience, receiving positive responses for its authenticity and clarity.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Visual Design */}
                            <div className="mb-12">
                                <h3 className="text-xl font-bold text-zinc-900 mb-6 border-b border-zinc-100 pb-2">Flyers & Social Posts</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="flex flex-col gap-4">
                                        <div className="relative aspect-[4/5] bg-zinc-100 rounded-xl overflow-hidden border border-zinc-100 shadow-lg">
                                            <Image
                                                src="/Hirex_rec_flyer.png"
                                                alt="Hirex REC Flyer"
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-zinc-900 mb-1">Hirex REC, Product Flyer</h4>
                                            <p className="text-sm text-zinc-500 mb-2">Tool: Canva | Type: Product Marketing</p>
                                            <p className="text-sm text-zinc-600 leading-relaxed">
                                                Designed a full product flyer for Hirex REC's AI-powered hiring platform, communicating core features, capabilities, and value proposition in a single visual. Focused on clarity and brand consistency to support sales and marketing outreach. Received positive feedback for its structured layout and professional presentation.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <div className="relative aspect-square bg-zinc-100 rounded-xl overflow-hidden border border-zinc-100 shadow-lg">
                                            <Image
                                                src="/wait no more..png"
                                                alt="AI Selekt Feature Post"
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-zinc-900 mb-1">AI Selekt, Feature Awareness Post (Wait No More)</h4>
                                            <p className="text-sm text-zinc-500 mb-2">Tool: Canva | Type: Social Media Creative</p>
                                            <p className="text-sm text-zinc-600 leading-relaxed">
                                                Created a social media post addressing a key pain point, slow candidate feedback, and positioned AI Selekt's interview analytics as the solution. Designed to drive feature awareness and audience engagement through a problem-hook approach.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Logos */}
                            <div className="mb-12">
                                <h3 className="text-xl font-bold text-zinc-900 mb-6 border-b border-zinc-100 pb-2">Logos & Brand Identity</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                                    <div className="flex flex-col gap-4">
                                        <div className="relative aspect-video bg-zinc-50 rounded-xl overflow-hidden p-6 flex items-center justify-center border border-zinc-100">
                                            <Image
                                                src="/Document.png"
                                                alt="Hirex REC Logo"
                                                width={200}
                                                height={100}
                                                className="object-contain w-full h-full"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-zinc-900 mb-0.5">Hirex REC</h4>
                                            <p className="text-xs text-zinc-500 mb-2 font-medium">AI-Powered Hiring Platform</p>
                                            <p className="text-sm text-zinc-600 leading-relaxed">
                                                Hirex REC's identity is built on confidence and speed. The bold uppercase wordmark communicates authority and directness, a brand that means business. The orange brings energy, urgency, and action, perfectly aligned with a fast moving hiring platform, while black adds professionalism and weight. Together, the design says we are bold, we are fast, and we get results.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <div className="relative aspect-video bg-zinc-50 rounded-xl overflow-hidden p-6 flex items-center justify-center border border-zinc-100">
                                            <Image
                                                src="/hirex_i.png"
                                                alt="Hirex i Logo"
                                                width={200}
                                                height={100}
                                                className="object-contain w-full h-full"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-zinc-900 mb-0.5">Hirex i</h4>
                                            <p className="text-xs text-zinc-500 mb-2 font-medium">Recruitment Intelligence Platform</p>
                                            <p className="text-sm text-zinc-600 leading-relaxed">
                                                The "i" in Hirex i does more than differentiate, it adds intelligence and humanity to the brand. The arrow integrated into the letterform signals precision and forward direction, reflecting a platform designed to point recruiters toward the right talent. Orange retains the brand's signature energy, while grey brings balance, analytical thinking, and neutrality, the perfect combination for a data driven recruitment tool.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <div className="relative aspect-video bg-zinc-50 rounded-xl overflow-hidden p-6 flex items-center justify-center border border-zinc-100">
                                            <Image
                                                src="/applycup trp.png"
                                                alt="Applycup Logo"
                                                width={200}
                                                height={100}
                                                className="object-contain w-full h-full"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-zinc-900 mb-0.5">Applycup Solutions</h4>
                                            <p className="text-xs text-zinc-500 mb-2 font-medium">Hiring Solutions & Recruitment Company</p>
                                            <p className="text-sm text-zinc-600 leading-relaxed">
                                                Applycup's identity is rooted in growth and trust. The upward arrow embedded in the "A" immediately communicates ambition and aspiration. A brand built to take businesses and careers higher. It is not decoration; it is direction, a visual commitment to always moving forward, always reaching further. Every candidate placed, every role filled, is another arrow pointed upward. Teal anchors the brand in trust, clarity, and long term thinking. Qualities every recruitment partner must earn before they can claim. It speaks to the companies who need reliability and the candidates who need confidence in the hands guiding their next step.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
}
