import React, { useMemo, useState } from "react";
import { useJobs } from "../hooks/useJobs";
import JobCard from "../components/JobCard";
import LoadingScreen from "../components/LoadingScreen";

const readSavedJobs = () => {
  try {
    return JSON.parse(localStorage.getItem("resume-match-saved-jobs") || "[]");
  } catch {
    return [];
  }
};

const Results = ({ resume, onNavigateToSaved, onBackToLanding, isDarkTheme, onToggleTheme }) => {
  const { jobs, loading, error } = useJobs(resume);
  const [query, setQuery] = useState("");
  const [savedJobs, setSavedJobs] = useState(readSavedJobs);

  const filteredJobs = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return jobs;
    return jobs.filter((job) =>
      [job.title, job.company, job.location, ...(job.tags || [])]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [jobs, query]);

  const toggleSaved = (job) => {
    const exists = savedJobs.some((item) => item.id === job.id);
    const next = exists
      ? savedJobs.filter((item) => item.id !== job.id)
      : [...savedJobs, job];
    setSavedJobs(next);
    localStorage.setItem("resume-match-saved-jobs", JSON.stringify(next));
  };

  if (loading) return <LoadingScreen resume={resume} />;

  return (
    <main className="min-h-screen px-5 py-8 text-white md:px-10">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary">ResumeMatch Jobs</h1>
          <p className="text-sm text-gray-400">Remote roles from public job-board feeds</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={onBackToLanding} className="rounded-lg border border-white/20 px-3 py-2 text-sm">Back</button>
          <button type="button" onClick={onNavigateToSaved} className="rounded-lg border border-white/20 px-3 py-2 text-sm">Saved ({savedJobs.length})</button>
          <button type="button" onClick={onToggleTheme} className="rounded-lg border border-white/20 px-3 py-2 text-sm">{isDarkTheme ? "Light mode" : "Dark mode"}</button>
        </div>
      </header>

      {resume?.skills?.length > 0 && (
        <section className="mb-6 rounded-xl border border-white/10 bg-slate-900/60 p-4">
          <h2 className="font-semibold">Skills detected in your resume</h2>
          <p className="mt-2 text-sm text-gray-300">{resume.skills.join(" · ")}</p>
          <p className="mt-2 text-xs text-gray-500">Matching is based on text overlap between detected skills and job titles/tags; it is a heuristic, not an employer assessment.</p>
        </section>
      )}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold">Available jobs <span className="text-sm font-normal text-gray-400">({filteredJobs.length})</span></h2>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title, company, skill..." className="w-full rounded-lg border border-white/20 bg-slate-900 px-4 py-2 text-sm md:max-w-sm" />
      </div>

      {error && <p className="mb-4 rounded-lg border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">{error}</p>}
      {filteredJobs.length === 0 ? (
        <p className="rounded-xl border border-white/10 p-8 text-center text-gray-400">No jobs found. Try a different search or check back later.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} saved={savedJobs.some((item) => item.id === job.id)} onSave={toggleSaved} />
          ))}
        </div>
      )}
    </main>
  );
};

export default Results;
