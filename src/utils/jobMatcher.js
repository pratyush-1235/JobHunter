const normalize = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9+#. ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const scoreJob = (resume, job) => {
  const skills = Array.isArray(resume?.skills) ? resume.skills : [];
  if (skills.length === 0) return 0;

  const jobText = normalize([
    job?.title,
    job?.company,
    ...(Array.isArray(job?.tags) ? job.tags : []),
  ].join(" "));

  const matched = skills.filter((skill) => {
    const token = normalize(skill);
    return token.length > 1 && jobText.includes(token);
  });

  return Math.round((matched.length / skills.length) * 100);
};
