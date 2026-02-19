"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import Image from "next/image";

interface ProjectCardProps {
    title: string;
    category: string;
    image: string;
    color?: string;
    className?: string;
}

export function ProjectCard({
    title,
    category,
    image,
    color = "#f5f5f5",
    className,
}: ProjectCardProps) {
    return (
        <motion.div
            className={cn(
                "group relative overflow-hidden rounded-2xl cursor-pointer",
                className
            )}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
        >
            <div
                className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl"
                style={{ backgroundColor: color }}
            >
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm mb-2">
                        {category}
                    </span>
                    <h3 className="text-xl font-semibold text-white">{title}</h3>
                </div>
            </div>
        </motion.div>
    );
}
