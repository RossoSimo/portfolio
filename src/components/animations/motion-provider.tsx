"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

interface MotionProviderProps {
    children: ReactNode;
}

/** Honors the OS "reduce motion" setting: movement is dropped, fades stay. */
export default function MotionProvider({ children }: MotionProviderProps) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
