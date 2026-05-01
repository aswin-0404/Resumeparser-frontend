function MatchResult({ result }) {
  if (!result) return null;

  let color = "text-red-500";
  if (result.score > 70) color = "text-green-500";
  else if (result.score >= 40) color = "text-yellow-500";

  return (
    <div className="bg-white p-6 rounded-xl shadow mb-6">
      <h2 className="text-xl font-semibold mb-4">Match Result</h2>

      <h3 className={`text-2xl font-bold ${color}`}>
        {result.score}%
      </h3>

      <p>Matched: {result.matched_skills.join(", ")}</p>
      <p>Missing: {result.missing_skills.join(", ")}</p>
      <p>Experience Gap: {result.experience_gap}</p>
    </div>
  );
}

export default MatchResult;