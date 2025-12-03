const router = require("express").Router();
const Project = require("../models/Project");

router.get("/active", async (_, res) => {
  const projects = await Project.find({ status: "open" });
  res.json(projects);
});

router.post("/", async (req, res) => {
  const proj = new Project(req.body);
  await proj.save();
  res.json(proj);
});

module.exports = router;