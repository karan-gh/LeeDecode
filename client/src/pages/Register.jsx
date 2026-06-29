import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import api from "../services/api";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

function Register() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            await api.post("/auth/register", {
                name,
                email,
                password
            });

            navigate("/login");

        } catch {

            alert("Registration failed");

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-background">

            <Card className="w-[420px]">

                <CardHeader>

                    <CardTitle className="text-3xl">

                        Create Account

                    </CardTitle>

                    <CardDescription>

                        Join LeeDecode and start debugging.

                    </CardDescription>

                </CardHeader>

                <CardContent>

                    <form
                        onSubmit={handleRegister}
                        className="space-y-5"
                    >

                        <div>

                            <Label>Name</Label>

                            <Input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />

                        </div>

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

                            Create Account

                        </Button>

                        <p className="text-center text-sm text-muted-foreground">

                            Already have an account?{" "}

                            <Link
                                to="/login"
                                className="text-blue-500"
                            >

                                Login

                            </Link>

                        </p>

                    </form>

                </CardContent>

            </Card>

        </div>

    );

}

export default Register;