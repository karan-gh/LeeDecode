import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../services/api";

function Dashboard() {

    const [courses, setCourses] = useState([]);

    useEffect(() => {

        const fetchCourses = async () => {

            const response = await api.get("/courses");

            setCourses(response.data.courses);

        };

        fetchCourses();

    }, []);

    return (

        <div>

            <h1>Courses</h1>

            {
                courses.map(course => (

                    <div key={course.id}>

                        <Link to={`/topics/${course.id}`}>

                            {course.title}

                        </Link>

                    </div>

                ))
            }

        </div>

    );

}

export default Dashboard;