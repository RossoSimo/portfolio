import Reveal from "@/components/animations/reveal";
import HomeAbout from "@/features/home/components/home-about";
import HomeCurrently from "@/features/home/components/home-currently";
import HomeFeaturedProjects from "@/features/home/components/home-featured-projects";
import HomeHero from "@/features/home/components/home-hero";
import HomeLatestPosts from "@/features/home/components/home-latest-posts";

export default function HomePage() {
    return (
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-14 px-6 py-12 sm:px-10 sm:py-16">
            <HomeHero />
            <Reveal><HomeAbout /></Reveal>
            <Reveal><HomeCurrently /></Reveal>
            <Reveal><HomeFeaturedProjects /></Reveal>
            <Reveal><HomeLatestPosts /></Reveal>
        </div>
    );
}
