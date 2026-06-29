import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";

import Layout from "../components/Layout";
import api from "../services/api";

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import {
    Alert,
    AlertTitle,
    AlertDescription
} from "@/components/ui/alert";

function Problem() {

    const { problemId } = useParams();

    const [problem, setProblem] = useState(null);
    const [code, setCode] = useState("");
    const [result, setResult] = useState(null);

    useEffect(() => {

        async function fetchProblem() {

            const response = await api.get(`/problems/${problemId}`);

            setProblem(response.data.problem);
            setCode(response.data.problem.starterCode);

        }

        fetchProblem();

    }, [problemId]);

    const handleSubmit = async () => {

        const response = await api.post("/submissions", {

            problemId: problem.id,
            code

        });

        setResult(response.data);

    };

    if (!problem) return <Layout><p>Loading...</p></Layout>;

    return (

        <Layout>

            <h1 className="text-4xl font-bold mb-8">

                {problem.title}

            </h1>

            <div className="grid lg:grid-cols-2 gap-8">

                <Card>

                    <CardHeader>

                        <CardTitle>

                            Problem

                        </CardTitle>

                            <div className="mb-6 flex gap-3 flex-wrap">

                                <span className="px-3 py-1 rounded-full bg-green-600 text-white text-sm">
                                    {problem.difficulty}
                                </span>

                                <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-sm">
                                    {problem.topic.title}
                                </span>

                                <span className="px-3 py-1 rounded-full bg-purple-600 text-white text-sm">
                                    {problem.topic.course.title}
                                </span>

                            </div>


                        <CardDescription>

                            Read carefully before solving.

                        </CardDescription>

                    </CardHeader>

                    <CardContent>

                        <p>

                            {problem.description}

                        </p>

                    </CardContent>

                </Card>

                <Card>

                    <CardHeader>

                        <CardTitle>

                            Code Editor

                        </CardTitle>

                    </CardHeader>

                    <CardContent>

                        <CardContent>

                            <Editor
                                height="500px"
                                defaultLanguage="javascript"
                                theme="vs-dark"
                                value={code}
                                onChange={(value) => setCode(value)}
                                options={{
                                    fontSize: 15,
                                    minimap: {
                                        enabled: false
                                    },
                                    scrollBeyondLastLine: false,
                                    automaticLayout: true
                                }}
                            />

                        </CardContent>

                    </CardContent>

                </Card>

            </div>

            <div className="mt-8">

                <Button
                    onClick={handleSubmit}
                    size="lg"
                >

                    Submit Solution

                </Button>

            </div>

            {

                result && (

                    <Alert
                        className={`mt-8 ${
                            result.passed
                                ? "border-green-500 bg-green-950"
                                : "border-red-500 bg-red-950"
                        }`}
                    >

                        <AlertTitle className="text-lg font-semibold">

                            {result.passed ? "✅ Accepted" : "❌ " + result.message}

                        </AlertTitle>

                        <AlertDescription className="mt-2">

                            {
                                result.passed
                                    ? "Congratulations! Your solution passed all hidden test cases."
                                    : "Review your code, fix the bug, and submit again."
                            }

                        </AlertDescription>

                    </Alert>

                )

            }

        </Layout>

    );

}

export default Problem;