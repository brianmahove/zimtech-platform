import React, { useEffect, useState } from "react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { api } from "../services/api";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  useEffect(() => {
    api.get("/projects/active").then(res => setProjects(res.data));
  }, []);
  return (
    <div>
      <h2>Active Projects</h2>
      {projects.map((proj) => (
        <Card key={proj._id}>{proj.title} - {proj.status}</Card>
      ))}
      <Button>View All Projects</Button>
    </div>
  );
}