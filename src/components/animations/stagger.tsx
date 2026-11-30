"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

import { revealVariants, STAGGER_STEP, VIEWPORT } from "@/components/animations/motion-tokens";

const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: STAGGER_STEP } },
};

const LIST_TAGS = {
    div: motion.div,
    ul: motion.ul,
} as const;

const ITEM_TAGS = {
    div: motion.div,
    li: motion.li,
} as const;

interface StaggerProps {
    children: ReactNode;
    as?: keyof typeof LIST_TAGS;
    className?: string;
}

/** Reveals its `StaggerItem` children one after another when the group scrolls into view. */
export function Stagger({ children, as = "div", className }: StaggerProps) {
    const Component = LIST_TAGS[as];

    return (
        <Component
            className={className}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
        >
            {children}
        </Component>
    );
}

interface StaggerItemProps {
    children: ReactNode;
    as?: keyof typeof ITEM_TAGS;
    className?: string;
}

export function StaggerItem({ children, as = "div", className }: StaggerItemProps) {
    const Component = ITEM_TAGS[as];

    return (
        <Component className={className} variants={revealVariants}>
            {children}
        </Component>
    );
}
