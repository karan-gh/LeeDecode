import { Bug } from "lucide-react";

function Navbar() {
    return (
        <header className="h-16 border-b bg-background flex items-center justify-between px-8 sticky top-0 z-50">

            <div className="flex items-center gap-3">

                <Bug className="text-blue-500" size={28} />

                <h1 className="text-2xl font-bold">
                    Lee<span className="text-blue-500">Decode</span>
                </h1>

            </div>

            <div className="text-sm text-muted-foreground">

                Debug. Learn. Repeat.

            </div>

        </header>
    );
}

export default Navbar;