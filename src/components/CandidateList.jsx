import  { useEffect, useState } from "react";
import API from "../Base_url/Api";

function CandidateList() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    API.get("/all-candidates/").then((res) =>
      setCandidates(res.data)
    );
  }, []);

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">
        Candidates
      </h2>

      {candidates.map((c) => (
        <div key={c.id} className="border p-4 mb-3 rounded">
          <h3 className="font-bold">{c.name}</h3>
          <p>{c.email}</p>
          <p>{c.skills.join(", ")}</p>
          <p>{c.experience} years</p>
        </div>
      ))}
    </div>
  );
}

export default CandidateList;