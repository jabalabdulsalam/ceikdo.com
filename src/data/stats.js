export function getStats({ projects, services, articles, careerStart, now = new Date() }) {
  const years = Math.max(1, now.getFullYear() - careerStart);

  return [
    { value: String(projects.length), labelKey: "stats.projects" },
    { value: `${years}+`, labelKey: "stats.years" },
    { value: String(services.length), labelKey: "stats.services" },
    { value: String(articles.length), labelKey: "stats.articles" },
  ];
}
