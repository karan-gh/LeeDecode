import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Topics from "./pages/Topics";
import Problems from "./pages/Problems";
import Problem from "./pages/Problem";
import Home from "./pages/Home";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {

    const token = localStorage.getItem("token");

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={
                        token
                            ? <Navigate to="/dashboard" replace />
                            : <Home />
                    }
                />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/topics/:courseId"
                    element={
                        <ProtectedRoute>
                            <Topics />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/problems/:topicId"
                    element={
                        <ProtectedRoute>
                            <Problems />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/problem/:problemId"
                    element={
                        <ProtectedRoute>
                            <Problem />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;