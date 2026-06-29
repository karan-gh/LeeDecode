import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import api from "../services/api";

function Topics() {

    const { courseId } = useParams();

    const [topics, setTopics] = useState([]);

    useEffect(() => {

        const fetchTopics = async () => {

            const response = await api.get(`/topics/${courseId}`);

            setTopics(response.data.topics);

        };

        fetchTopics();

    }, [courseId]);

    return (

        <div>

            <h1>Topics</h1>

            {

                topics.map(topic => (

                    <div key={topic.id}>

                        <Link to={`/problems/${topic.id}`}>

                            {topic.title}

                        </Link>

                    </div>

                ))

            }

        </div>

    );

}

export default Topics;