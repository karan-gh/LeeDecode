import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import api from "../services/api";

function Problems() {

    const { topicId } = useParams();

    const [problems, setProblems] = useState([]);

    useEffect(() => {

        const fetchProblems = async () => {

            const response = await api.get(`/problems/topic/${topicId}`);

            setProblems(response.data.problems);

        };

        fetchProblems();

    }, [topicId]);

    return (

        <div>

            <h1>Problems</h1>

            {

                problems.map(problem => (

                    <div key={problem.id}>

                        <Link to={`/problem/${problem.id}`}>

                            {problem.title}

                        </Link>

                    </div>

                ))

            }

        </div>

    );

}

export default Problems;