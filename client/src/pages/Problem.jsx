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

                    <Alert className="mt-8">

                        <AlertTitle>

                            {result.message}

                        </AlertTitle>

                        <AlertDescription>

                            {

                                result.passed

                                    ? "All hidden test cases passed."

                                    : "Please debug your solution and try again."

                            }

                        </AlertDescription>

                    </Alert>

                )

            }

        </Layout>

    );

}

export default Problem;