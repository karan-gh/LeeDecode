import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function Layout({ children }) {
    return (
        <div className="h-screen bg-background text-foreground overflow-hidden">

            <Navbar />

            <div className="flex h-[calc(100vh-64px)]">

                <Sidebar />

                <main className="flex-1 overflow-y-auto p-6">

                    {children}

                </main>

            </div>

        </div>
    );
}

export default Layout;