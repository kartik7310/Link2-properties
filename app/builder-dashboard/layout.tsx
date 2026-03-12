import BuilderSidebar from "./_components/BuilderSidebar";
import Navbar from "./_components/Navbar";

export default function BuilderLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="h-screen flex flex-col bg-gray-100">

            {/* Top Navbar */}
            <Navbar />

            {/* Sidebar + Content */}
            <div className="flex flex-1 overflow-hidden">

                <BuilderSidebar />

                <main className="flex-1 p-6 overflow-y-auto ">
                    {children}
                </main>

            </div>

        </div>
    );
}