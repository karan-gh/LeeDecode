import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Bug, Code2, BrainCircuit } from "lucide-react";

function Home() {
    return (
        <div className="min-h-screen bg-background text-foreground">

            <header className="border-b">

                <div className="max-w-7xl mx-auto h-16 flex items-center justify-between px-6">

                    <div className="flex items-center gap-2">

                        <Bug className="text-blue-500" />

                        <h1 className="text-2xl font-bold">

                            Lee<span className="text-blue-500">Decode</span>

                        </h1>

                    </div>

                    <div className="flex gap-3">

                        <Link to="/login">
                            <Button variant="outline">
                                Login
                            </Button>
                        </Link>

                        <Link to="/register">
                            <Button>
                                Get Started
                            </Button>
                        </Link>

                    </div>

                </div>

            </header>

            <section className="max-w-7xl mx-auto px-6 py-24 text-center">

                <h1 className="text-6xl font-bold">

                    Learn Programming

                    <br />

                    by

                    <span className="text-blue-500">

                        {" "}Debugging

                    </span>

                </h1>

                <p className="mt-8 text-xl text-muted-foreground">

                    Solve real debugging challenges instead of writing code from scratch.

                </p>

                <div className="mt-10 flex justify-center gap-4">

                    <Link to="/register">

                        <Button size="lg">

                            Start Learning

                        </Button>

                    </Link>

                    <Link to="/login">

                        <Button
                            size="lg"
                            variant="outline"
                        >

                            Login

                        </Button>

                    </Link>

                </div>

            </section>

            <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6 pb-20">

                <Card className="p-6">

                    <Code2 className="text-blue-500 mb-4" />

                    <h2 className="font-semibold text-xl">

                        Real Bugs

                    </h2>

                    <p className="mt-3 text-muted-foreground">

                        Fix broken code instead of solving empty templates.

                    </p>

                </Card>

                <Card className="p-6">

                    <BrainCircuit className="text-blue-500 mb-4" />

                    <h2 className="font-semibold text-xl">

                        Think Like Engineers

                    </h2>

                    <p className="mt-3 text-muted-foreground">

                        Learn debugging the way backend engineers work.

                    </p>

                </Card>

                <Card className="p-6">

                    <Bug className="text-blue-500 mb-4" />

                    <h2 className="font-semibold text-xl">

                        Hidden Tests

                    </h2>

                    <p className="mt-3 text-muted-foreground">

                        Validate your fixes using real hidden test cases.

                    </p>

                </Card>

            </section>

        </div>
    );
}

export default Home;