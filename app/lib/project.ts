export type Project = {
  lay: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    lay: "portfolio",
    name: "Portfolio",
    description: "My personal site built with Next.js"
  },
  {
    lay: "todo-app",
    name: "Todo App",
    description: "A simple task list"
  },
  {
    lay: "weather-app",
    name: "Weather App",
    description: "Shows the weather of the city"
  },
];

export function getProject(lay: string) {
  return projects.find((project) => project.lay === lay);
}