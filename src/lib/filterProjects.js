/**
 * Filter projects by category tab and case-insensitive substring search.
 * @param {Array} projects
 * @param {{ category?: string, query?: string }} options
 */
export function filterProjects(projects, { category = 'All', query = '' } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory =
      category === 'All' ||
      (category === 'Flagship' ? project.tier === 'flagship' : project.category === category);

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      project.title,
      project.tagline,
      project.category,
      project.problem,
      ...(project.techStack || []),
      ...(project.badges || []),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}
