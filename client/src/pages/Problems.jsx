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

    const [topic, setTopic] = useState(null);

    useEffect(() => {

        async function fetchProblems() {

            const response = await api.get(`/problems/topic/${topicId}`);

            setTopic(response.data.topic);
            setProblems(response.data.problems);
        }

        fetchProblems();

    }, [topicId]);

    return (

        <Layout>

                <div className="mb-8">

                    <p className="text-sm text-muted-foreground">

                        {topic?.course.title} &gt; {topic?.title}

                    </p>

                    <h1 className="text-4xl font-bold mt-2">

                        {topic?.title}

                    </h1>

                </div>

            <div className="grid gap-6">

                {problems.map(problem => (

                    <Card
                        key={problem.id}
                        className="transition hover:shadow-xl"
                    >

                        <CardHeader>

                            <div className="flex justify-between items-center">

                                <div className="flex items-center justify-between">

                                    <h2 className="font-semibold">

                                        {problem.title}

                                    </h2>

                                    {
                                        problem.completed && (

                                            <Badge className="bg-green-600">

                                                Completed

                                            </Badge>

                                        )
                                    }

                                </div>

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