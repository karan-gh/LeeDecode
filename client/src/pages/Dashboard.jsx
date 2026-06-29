import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Layout from "../components/Layout";
import api from "../services/api";

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

function Dashboard() {

    const [courses, setCourses] = useState([]);

    useEffect(() => {

        async function fetchCourses() {

            const response = await api.get("/courses");

            setCourses(response.data.courses);

        }

        fetchCourses();

    }, []);

    return (

        <Layout>

            <div className="mb-10">

                <h1 className="text-4xl font-bold">

                    Welcome to <span className="text-blue-500">LeeDecode</span>

                </h1>

                <p className="text-muted-foreground mt-3">

                    Learn programming by fixing real bugs.

                </p>

            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                {courses.map(course => (

                    <Card
                        key={course.id}
                        className="transition hover:shadow-xl hover:scale-[1.02]"
                    >

                        <CardHeader>

                            <CardTitle>

                                📘 {course.title}

                            </CardTitle>

                            <CardDescription>

                                {course.description}

                            </CardDescription>

                        </CardHeader>

                        <CardContent>

                            <p className="text-sm text-muted-foreground">

                                Start learning debugging from beginner level.

                            </p>

                        </CardContent>

                        <CardFooter>

                            <Link
                                to={`/topics/${course.id}`}
                                className="w-full"
                            >

                                <Button className="w-full">

                                    Start Course

                                </Button>

                            </Link>

                        </CardFooter>

                    </Card>

                ))}

            </div>

        </Layout>

    );

}

export default Dashboard;