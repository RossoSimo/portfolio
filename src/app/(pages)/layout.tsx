export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="mx-auto flex w-full max-w-5xl flex-col px-6 py-12 sm:px-10 sm:py-16">
            {children}
        </div>
    );
}