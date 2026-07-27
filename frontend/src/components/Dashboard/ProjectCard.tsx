import type { Project } from "../../types/project";

interface Props {
  project: Project;
  onClick: () => void;
}

const ProjectCard = ({
  project,
  onClick,
}: Props) => {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer rounded-lg border p-5 transition hover:shadow-lg"
    >
      <h2 className="text-xl font-semibold">
        {project.name}
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        {project.description}
      </p>
    </div>
  );
};

export default ProjectCard;