import React, { useEffect, useState } from "react";
import JobCard from "../components/JobCard";

const STORAGE_KEY = "resume-match-saved-jobs";

const SavedJobs = ({ onBackToResults, isDarkTheme, onToggleTheme }) => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    try {
      setJobs(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
    } catch {
      setJobs([]);
    }
  }, []);

  const removeJob = (job) => {
    const next = jobs.filter((item) => item.id !== job.id);
    setJobs(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  return (
    <main className="min-h-screen px-5 py-8 text-white md:px-10">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary">Saved jobs</h1>
          <p className="text-sm text-gray-400">{jobs.length} saved role(s), stored in this browser</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={onBackToResults} className="rounded-lg border border-white/20 px-3 py-2 text-sm">Back to results</button>
          <button type="button" onClick={onToggleTheme} className="rounded-lg border border-white/20 px-3 py-2 text-sm">{isDarkTheme ? "Light mode" : "Dark mode"}</button>
        </div>
      </header>
      {jobs.length === 0 ? (
        <p className="rounded-xl border border-white/10 p-8 text-center text-gray-400">You have not saved any jobs yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {jobs.map((job) => <JobCard key={job.id} job={job} saved onSave={removeJob} />)}
        </div>
      )}
    </main>
  );
};

export default SavedJobs;
