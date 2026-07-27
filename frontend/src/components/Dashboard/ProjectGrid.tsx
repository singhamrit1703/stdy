import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import ProjectCard from "./ProjectCard";
import CreateProjectModal from "./CreateProjectModal";

import {
  createProject,
  getProjects,
} from "../../services/projectApi";

import type { Project } from "../../types/project";

const ProjectGrid = () => {
  const navigate = useNavigate();

  const [projects, setProjects] =
    useState<Project[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [open, setOpen] =
    useState(false);

  const loadProjects = async () => {
    try {
      const data = await getProjects();
      setProjects(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleCreate = async (
    name: string,
    description: string
  ) => {
    await createProject(name, description);
    await loadProjects();
  };

  if (loading) {
    return (
      <div className="text-zinc-400">
        Loading...
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-4 gap-6">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={() =>
              navigate(
                `/workspace/${project.id}`
              )
            }
          />
        ))}

        <button
          onClick={() => setOpen(true)}
          className="flex h-40 items-center justify-center rounded-lg border-2 border-dashed border-zinc-600 text-5xl text-zinc-400 transition hover:border-blue-500 hover:text-blue-500"
        >
          +
        </button>
      </div>

      <CreateProjectModal
        open={open}
        onClose={() => setOpen(false)}
        onCreate={handleCreate}
      />
    </>
  );
};

export default ProjectGrid;