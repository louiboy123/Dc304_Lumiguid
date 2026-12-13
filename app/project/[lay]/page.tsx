import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/app/lib/project";
import FavoriteButton from "./favorite-button";

export function generateStaticParams() {
  return projects.map((project) => ({ lay: project.lay }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ lay: string }>;
}) {
  const { lay } = await params;

  await new Promise((resolve) => setTimeout(resolve, 2000));
  if (lay === "broken") {
    throw new Error("This project failed to load. Please try again later.");
  }

  const project = getProject(lay);

  if (!project) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{project.name}</h1>
      <p className="mt-2">{project.description}</p>
      <FavoriteButton />
      <Link href="/projects" className="mt-4 inline-block underline">
        Back to projects
      </Link>
    </main>
  );
}
