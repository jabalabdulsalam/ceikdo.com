export function getStats({ projects, services, articles, careerStart, now = new Date() }) {
  const years = Math.max(1, now.getFullYear() - careerStart);

  return [
    { value: String(projects.length), label: "Projects delivered" },
    { value: `${years}+`, label: "Years building" },
    { value: String(services.length), label: "Services" },
    { value: String(articles.length), label: "Articles" },
  ];
}
