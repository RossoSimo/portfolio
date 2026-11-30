"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { revealVariants, VIEWPORT } from "@/components/animations/motion-tokens";

const REVEAL_TAGS = {
    div: motion.div,
    li: motion.li,
} as const;

interface RevealProps {
    children: ReactNode;
    as?: keyof typeof REVEAL_TAGS;
    className?: string;
    /** Extra delay in seconds, for sequencing elements that enter together. */
    delay?: number;
}

/** Fades and lifts its content into place the first time it scrolls into view. */
export default function Reveal({ children, as = "div", className, delay = 0 }: RevealProps) {
    const Component = REVEAL_TAGS[as];

    return (
        <Component
            className={className}
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            custom={delay}
        >
            {children}
        </Component>
    );
}
