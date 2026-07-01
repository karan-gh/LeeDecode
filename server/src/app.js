const express = require("express");
const cors = require("cors");
const courseRoutes = require("./modules/courses/courses.routes");
const topicRoutes = require("./modules/topics/topics.routes");
const problemRoutes = require("./modules/problems/problems.routes");
const submissionRoutes = require("./modules/submissions/submissions.routes");
const dashboardRoutes =
    require("./modules/dashboard/dashboard.routes");

const authRoutes = require("./modules/auth/auth.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "LeeDecode API is running"
    });
});


app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/topics", topicRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/api/dashboard", dashboardRoutes);

module.exports = app;