import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";

import api from "../services/api";

function Problem() {

    const { problemId } = useParams();

    const [problem, setProblem] = useState(null);
    const [code, setCode] = useState("");

    useEffect(() => {

        const fetchProblem = async () => {

            const response = await api.get(`/problems/${problemId}`);

            setProblem(response.data.problem);
            setCode(response.data.problem.starterCode);

        };

        fetchProblem();

    }, [problemId]);

    if (!problem) {
        return <h2>Loading...</h2>;
    }

        const handleSubmit = async () => {

            const response = await api.post("/submissions", {

                problemId: problem.id,

                code

            });

            alert(response.data.message);

        };


    return (

        <div style={{ padding: "20px" }}>

            <h1>{problem.title}</h1>

            <p>{problem.description}</p>

            <Editor
                height="500px"
                defaultLanguage="javascript"
                value={code}
                onChange={(value) => setCode(value)}
            />

            <br />

            <button onClick={handleSubmit}>
                Submit
            </button>   

        </div>

    );

}

export default Problem;