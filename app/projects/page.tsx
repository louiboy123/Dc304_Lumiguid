import { projects } from "@/app/lib/project";
import ProjectSearch from "./project-search";

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Projects</h1>
      <ProjectSearch projects={projects} />
    </main>
  );
}
