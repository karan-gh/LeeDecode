const express = require("express");

const router = express.Router();

const courseController = require("./courses.controller");

router.get("/", courseController.getAllCourses);

module.exports = router;