import { useContext } from "react";
import { useOutletContext, useSearchParams } from "react-router-dom";
import { JobContext } from "../../Components/ForEmployee/JobContext";
import JobCard from "../../Components/ForEmployee/JobCard";
import SearchBox from "../../Components/SearchBox";

export default function SearchJobs() {
  const { jobs } = useContext(JobContext);
  const { status, retry } = useOutletContext();
  const [params] = useSearchParams();
  const query = (params.get("q") || "").trim().toLowerCase();
  const matches = (jobs || []).filter(
    (job) =>
      [job.title, job.company, job.skill, job.skills]
        .flat()
        .some(
          (field) =>
            typeof field === "string" && field.toLowerCase().includes(query),
        ) || !query,
  );

  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Search jobs</h1>
      <SearchBox />
      <div className="mt-6" aria-live="polite">
        {status === "loading" && <p>Loading job listings…</p>}
        {status === "error" && (
          <p>
            Job listings could not be loaded.{" "}
            <button className="underline" onClick={retry}>
              Try again
            </button>
          </p>
        )}
        {status === "ready" &&
          (matches.length ? (
            <JobCard Jobs={matches} app={false} />
          ) : (
            <p>
              {query
                ? "No matching jobs. Try another title, company, or skill."
                : "No job listings are available yet."}
            </p>
          ))}
      </div>
    </section>
  );
}
