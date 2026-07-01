import { Bug, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react"; 
import { Button } from "@/components/ui/button";

function Navbar() {

    const navigate = useNavigate();
    const [username, setUsername] = useState("");
            useEffect(() => {
                const savedName = localStorage.getItem("username");
                if (savedName) {
                    setUsername(savedName);
                }
            }, []);

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("username");
        navigate("/login", { replace: true });


    };

    return (
            <header className="h-16 border-b bg-background flex items-center justify-between px-8 sticky top-0 z-50">
                <div className="flex items-center gap-3">
                    <Bug className="text-blue-500" size={28} />
                    <h1 className="text-2xl font-bold">
                        Lee<span className="text-blue-500">Decode</span>
                    </h1>
                </div>
                
                <div className="flex items-center gap-6">
                    {/* Dynamically swaps text if username is present */}
                    {username ? (
                        <span className="text-sm font-medium text-muted-foreground">
                            👋 Hello, <span className="text-foreground font-semibold">{username}</span>
                        </span>
                    ) : (
                        <span className="text-sm text-muted-foreground">
                            Debug. Learn. Repeat.
                        </span>
                    )}

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleLogout}
                    >
                        <LogOut size={16} className="mr-2" />
                        Logout
                    </Button>
                </div>
            </header>
        );
    }

export default Navbar;