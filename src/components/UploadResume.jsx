import  { useState } from "react";
import API from "../Base_url/Api";


function UploadResume({ setCandidateId }) {
  const [file, setFile] = useState(null);
  const [parsed, setParsed] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Select a file");

    const formData = new FormData();
    formData.append("resume", file);

    setLoading(true);

    try {
      
      const uploadRes = await API.post("/upload-resume/", formData);
      const id = uploadRes.data.candidate_id;

      setCandidateId(id);

      
      const parseRes = await API.post(`/parse-resume/${id}/`);
      setParsed(parseRes.data);
    } catch (err) {
      console.log(err);
      alert("Upload/Parse failed");
    }

    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mb-6">
      <h2 className="text-xl font-semibold mb-4">Upload Resume</h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="border p-2 w-full mb-4"
      />

      <button
        onClick={handleUpload}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {loading ? "Processing..." : "Upload & Parse"}
      </button>

      {parsed && (
        <div className="mt-6">
          <h3 className="font-semibold mb-3">Edit Candidate</h3>

          <input
            className="border p-2 w-full mb-2"
            value={parsed.name || ""}
            onChange={(e) =>
              setParsed({ ...parsed, name: e.target.value })
            }
          />

          <input
            className="border p-2 w-full mb-2"
            value={parsed.email || ""}
            onChange={(e) =>
              setParsed({ ...parsed, email: e.target.value })
            }
          />

          <input
            className="border p-2 w-full mb-2"
            value={parsed.phone || ""}
            onChange={(e) =>
              setParsed({ ...parsed, phone: e.target.value })
            }
          />

          <input
            className="border p-2 w-full mb-2"
            value={(parsed.skills || []).join(", ")}
            onChange={(e) =>
              setParsed({
                ...parsed,
                skills: e.target.value.split(","),
              })
            }
          />

          <input
            className="border p-2 w-full mb-2"
            value={parsed.experience || ""}
            onChange={(e) =>
              setParsed({ ...parsed, experience: e.target.value })
            }
          />
        </div>
      )}
    </div>
  );
}

export default UploadResume;