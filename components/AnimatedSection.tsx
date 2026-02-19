"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/cn";

const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] },
    },
};

const fadeInVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] },
    },
};

const slideLeftVariants: Variants = {
    hidden: { opacity: 0, x: -60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] },
    },
};

const slideRightVariants: Variants = {
    hidden: { opacity: 0, x: 60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] },
    },
};

const scaleUpVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] },
    },
};

const variantMap = {
    fadeUp: fadeUpVariants,
    fadeIn: fadeInVariants,
    slideLeft: slideLeftVariants,
    slideRight: slideRightVariants,
    scaleUp: scaleUpVariants,
};

interface AnimatedSectionProps {
    children: React.ReactNode;
    className?: string;
    variant?: keyof typeof variantMap;
    delay?: number;
    as?: "div" | "section" | "article" | "span" | "h1" | "h2" | "h3" | "p";
}

export function AnimatedSection({
    children,
    className,
    variant = "fadeUp",
    delay = 0,
    as = "div",
}: AnimatedSectionProps) {
    const Component = motion.create(as);
    const variants = variantMap[variant];

    const delayedVariants: Variants = {
        hidden: variants.hidden,
        visible: {
            ...(variants.visible as object),
            transition: {
                ...((variants.visible as Record<string, unknown>).transition as object),
                delay,
            },
        },
    };

    return (
        <Component
            variants={delayedVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className={cn(className)}
        >
            {children}
        </Component>
    );
}

interface StaggerContainerProps {
    children: React.ReactNode;
    className?: string;
    staggerDelay?: number;
}

export function StaggerContainer({
    children,
    className,
    staggerDelay = 0.1,
}: StaggerContainerProps) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
                visible: {
                    transition: {
                        staggerChildren: staggerDelay,
                    },
                },
            }}
            className={cn(className)}
        >
            {children}
        </motion.div>
    );
}
