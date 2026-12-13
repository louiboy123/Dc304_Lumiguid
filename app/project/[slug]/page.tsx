import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/app/lib/project";
import FavoriteButton from "./favorite-button";
<<<<<<< HEAD:app/project/[lay]/page.tsx

=======
>>>>>>> 864ac7ba4096e5c0bb73aa8d0d5ae570f6f79802:app/project/[slug]/page.tsx
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  await new Promise((resolve) => setTimeout(resolve, 2000));
  if (slug === "broken") {
    throw new Error("This project failed to load. Please try again later.");
  }

  const project = getProject(slug);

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
