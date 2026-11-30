import Reveal from "@/components/animations/reveal";

// Unlike a layout, a template re-mounts on every navigation, so each page gets a soft entrance.
export default function PagesTemplate({ children }: { children: React.ReactNode }) {
    return <Reveal>{children}</Reveal>;
}
