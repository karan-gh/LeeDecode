import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import api from "../services/api";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post("/auth/login", {
                email,
                password
            });

            
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("username", response.data.user.name);
            navigate("/dashboard");

        } catch {

            alert("Invalid credentials");

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-950">

            <Card className="w-[420px] bg-slate-900 border-slate-800 text-white">

                <CardHeader>

                    <CardTitle className="text-3xl">

                        Welcome Back

                    </CardTitle>

                    <CardDescription>

                        Login to continue debugging.

                    </CardDescription>

                </CardHeader>

                <CardContent>

                    <form
                        onSubmit={handleLogin}
                        className="space-y-5"
                    >

                        <div>

                            <Label>Email</Label>

                            <Input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />

                        </div>

                        <div>

                            <Label>Password</Label>

                            <Input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                        >

                            Login

                        </Button>

                        <p className="text-center text-sm text-muted-foreground">

                            Don't have an account?{" "}

                            <Link
                                to="/register"
                                className="text-blue-500"
                            >

                                Register

                            </Link>

                        </p>

                    </form>

                </CardContent>

            </Card>

        </div>

    );

}

export default Login;