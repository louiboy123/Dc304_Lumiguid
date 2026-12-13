import { projects } from "@/app/lib/project";
import ProjectSearch from "./project-search";

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Projects</h1>
<<<<<<< HEAD
      <ProjectSearch projects={projects} />
=======
      <ul className="mt-4 space-y-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/project/${project.slug}`}
              className="underline"
            >
              {project.name}
            </Link>
          </li>
        ))}
      </ul>
>>>>>>> 864ac7ba4096e5c0bb73aa8d0d5ae570f6f79802
    </main>
  );
}
