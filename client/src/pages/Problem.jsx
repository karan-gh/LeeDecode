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

            <div className="h-full overflow-hidden flex flex-col">

                <div className="mb-4">

                    <h1 className="text-3xl font-bold">

                        {problem.title}

                    </h1>

                    <div className="flex gap-3 mt-3 flex-wrap">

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

                </div>

                <div className="grid lg:grid-cols-2 gap-6 flex-1 min-h-0">

                    <Card className="flex flex-col min-h-0">

                        <CardHeader>

                            <CardTitle>

                                Problem

                            </CardTitle>

                            <CardDescription>

                                Read carefully before solving.

                            </CardDescription>

                        </CardHeader>

                        <CardContent className="flex-1 overflow-y-auto">

                            <p className="whitespace-pre-wrap">

                                {problem.description}

                            </p>

                        </CardContent>

                    </Card>

                    <Card className="flex flex-col min-h-0">

                        <CardHeader>

                            <CardTitle>

                                Code Editor

                            </CardTitle>

                        </CardHeader>

                        <CardContent className="flex-1 p-0 overflow-hidden">

                            <Editor

                                height="100%"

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

                    </Card>

                </div>

                <div className="mt-4 border-t pt-4 flex items-center gap-4">

                    <Button

                        onClick={handleSubmit}

                        size="lg"

                    >

                        Submit Solution

                    </Button>

                    {

                        result && (

                            <Alert

                                className={`flex-1 ${

                                    result.passed

                                        ? "border-green-500 bg-green-950"

                                        : "border-red-500 bg-red-950"

                                }`}

                            >

                                <AlertTitle>

                                    {

                                        result.passed

                                            ? "✅ Accepted"

                                            : "❌ " + result.message

                                    }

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

                </div>

            </div>

        </Layout>

    );

}

export default Problem;