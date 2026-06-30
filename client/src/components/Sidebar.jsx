import { Home, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

function Sidebar() {

    return (

        <aside className="w-64 border-r bg-background p-5 h-full flex-shrink-0">

            <nav className="space-y-2">

                <Link
                    to="/dashboard"
                    className="flex items-center gap-3 rounded-lg p-3 hover:bg-accent"
                >

                    <Home size={18} />

                    Dashboard

                </Link>

                <div className="flex items-center gap-3 rounded-lg p-3 text-muted-foreground">

                    <BookOpen size={18} />

                    Courses

                </div>

            </nav>

        </aside>

    );

}

export default Sidebar;