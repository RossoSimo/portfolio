import HomeHero from "@/features/home/components/home-hero";

export default function HomePage() {
    return (
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-12 sm:px-10 sm:py-16">
            <HomeHero />
        </div>
    );
}