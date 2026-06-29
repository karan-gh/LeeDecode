import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Topics from "./pages/Topics";
import Problems from "./pages/Problems";
import Problem from "./pages/Problem";
import Home from "./pages/Home";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard/>} />
                <Route path="/topics/:courseId" element={<Topics />} />
                <Route path="/problems/:topicId" element={<Problems />} />
                <Route path="/problem/:problemId" element={<Problem />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;