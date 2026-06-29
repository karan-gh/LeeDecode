import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import Layout from "../components/Layout";
import api from "../services/api";

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardFooter
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

function Topics() {

    const { courseId } = useParams();

    const [topics, setTopics] = useState([]);

    useEffect(() => {

        async function fetchTopics() {

            const response = await api.get(`/topics/${courseId}`);

            setTopics(response.data.topics);

        }

        fetchTopics();

    }, [courseId]);

    return (

        <Layout>

            <h1 className="text-4xl font-bold mb-8">
                Topics
            </h1>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                {topics.map(topic => (

                    <Card
                        key={topic.id}
                        className="transition hover:shadow-xl hover:scale-[1.02]"
                    >

                        <CardHeader>

                            <CardTitle>
                                📂 {topic.title}
                            </CardTitle>

                            <CardDescription>

                                Practice debugging problems.

                            </CardDescription>

                        </CardHeader>

                        <CardFooter>

                            <Link
                                to={`/problems/${topic.id}`}
                                className="w-full"
                            >

                                <Button className="w-full">

                                    Open Topic

                                </Button>

                            </Link>

                        </CardFooter>

                    </Card>

                ))}

            </div>

        </Layout>

    );

}

export default Topics;