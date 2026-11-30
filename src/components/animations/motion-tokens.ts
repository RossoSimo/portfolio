import type { Transition, Variants } from "framer-motion";

/** Shared timing so every animation on the site feels the same: short, soft, no bounce. */
export const REVEAL_DURATION = 0.5;
export const REVEAL_OFFSET_Y = 12;
export const STAGGER_STEP = 0.08;
export const EASE_OUT_SOFT = [0.22, 1, 0.36, 1] as const;

/** Start revealing slightly before an element is fully on screen. */
export const VIEWPORT = { once: true, margin: "0px 0px -10% 0px" } as const;

function revealTransition(delay = 0): Transition {
    return { duration: REVEAL_DURATION, ease: EASE_OUT_SOFT, delay };
}

export const revealVariants: Variants = {
    hidden: { opacity: 0, y: REVEAL_OFFSET_Y },
    // `custom` carries an optional per-element delay in seconds.
    visible: (delay: number = 0) => ({ opacity: 1, y: 0, transition: revealTransition(delay) }),
};
