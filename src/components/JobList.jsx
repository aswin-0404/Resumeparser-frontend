import  { useEffect, useState } from "react";
import API from "../Base_url/Api";

function JobList({ candidateId, setMatchResult }) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    API.get("/list-jobs/").then((res) => setJobs(res.data));
  }, []);

  const handleMatch = async (jobId) => {
    if (!candidateId) return alert("Upload a resume first");

    const res = await API.post("/match-job/", {
      candidate_id: candidateId,
      job_id: jobId,
    });

    setMatchResult(res.data);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mb-6">
      <h2 className="text-xl font-semibold mb-4">Jobs</h2>

      {jobs.map((job) => (
        <div key={job.id} className="border p-4 mb-3 rounded">
          <h3 className="font-bold">{job.title}</h3>
          <p>Skills: {job.skills.join(", ")}</p>

          <button
            onClick={() => handleMatch(job.id)}
            className="mt-2 bg-purple-500 text-white px-3 py-1 rounded"
          >
            Match Against Job
          </button>
        </div>
      ))}
    </div>
  );
}

export default JobList;