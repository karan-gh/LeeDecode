import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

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

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function Problems() {

    const { topicId } = useParams();

    const [problems, setProblems] = useState([]);

    useEffect(() => {

        async function fetchProblems() {

            const response = await api.get(`/problems/topic/${topicId}`);

            setProblems(response.data.problems);

        }

        fetchProblems();

    }, [topicId]);

    return (

        <Layout>

            <h1 className="text-4xl font-bold mb-8">
                Debugging Problems
            </h1>

            <div className="grid gap-6">

                {problems.map(problem => (

                    <Card
                        key={problem.id}
                        className="transition hover:shadow-xl"
                    >

                        <CardHeader>

                            <div className="flex justify-between items-center">

                                <CardTitle>

                                    🐞 {problem.title}

                                </CardTitle>

                                <Badge>

                                    Easy

                                </Badge>

                            </div>

                            <CardDescription>

                                {problem.description}

                            </CardDescription>

                        </CardHeader>

                        <CardContent>

                            <p className="text-sm text-muted-foreground">

                                Fix the bug and pass all hidden test cases.

                            </p>

                        </CardContent>

                        <CardFooter>

                            <Link
                                to={`/problem/${problem.id}`}
                                className="w-full"
                            >

                                <Button className="w-full">

                                    Solve Problem

                                </Button>

                            </Link>

                        </CardFooter>

                    </Card>

                ))}

            </div>

        </Layout>

    );

}

export default Problems;