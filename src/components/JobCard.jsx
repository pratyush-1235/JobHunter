import React from "react";

const JobCard = ({ job, saved = false, onSave }) => (
  <article className="rounded-xl border border-white/10 bg-slate-900/70 p-5 shadow-lg">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 className="text-lg font-bold">{job.title || "Untitled role"}</h3>
        <p className="mt-1 text-sm text-gray-400">
          {job.company || "Company not listed"} · {job.location || "Remote"}
        </p>
      </div>
      {Number.isFinite(job.score) && (
        <span className="rounded-full bg-primary/15 px-3 py-1 text-sm font-semibold text-primary">
          {job.score}% skill match
        </span>
      )}
    </div>
    <div className="mt-3 flex flex-wrap gap-2">
      {(job.tags || []).slice(0, 8).map((tag) => (
        <span key={tag} className="rounded-full bg-white/10 px-2 py-1 text-xs text-gray-300">
          {tag}
        </span>
      ))}
    </div>
    <div className="mt-4 flex items-center justify-between gap-3">
      <span className="text-xs text-gray-500">
        {job.source || "Job board"}{job.salary ? ` · ${job.salary}` : ""}
      </span>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onSave?.(job)}
          className="rounded-lg border border-white/20 px-3 py-2 text-sm hover:bg-white/10"
        >
          {saved ? "Saved" : "Save"}
        </button>
        {job.url && (
          <a
            href={job.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white hover:opacity-90"
          >
            View job
          </a>
        )}
      </div>
    </div>
  </article>
);

export default JobCard;
