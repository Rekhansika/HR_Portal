import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Leave() {
  const [leaves, setLeaves] = useState([]);
  const [reason, setReason] = useState("");

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const res = await API.get("/leave");
      setLeaves(res.data);
    } catch {
      alert("Failed to fetch leaves ❌");
    }
  };

  const applyLeave = async () => {
    if (!reason) return alert("Enter reason");

    try {
      await API.post("/leave/apply", {
        date: new Date().toISOString().split("T")[0],
        reason
      });

      setReason("");
      fetchLeaves();
    } catch {
      alert("Leave failed ❌");
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <div className="card mb-4">
            <h2 className="font-bold mb-2">Apply Leave</h2>

            <input
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Reason"
              className="w-full p-2 border rounded mb-2"
            />

            <button onClick={applyLeave} className="btn btn-primary">
              Apply Leave
            </button>
          </div>

          <div className="card">
            <h2 className="font-bold mb-2">My Leaves</h2>

            {leaves.map((l) => (
              <p key={l._id}>
                {l.date} - {l.type} ({l.status})
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}