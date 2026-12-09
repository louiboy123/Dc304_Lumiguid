import Link from "next/link";
import { projects } from "@/app/lib/project";

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Projects</h1>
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
    </main>
  );
}
