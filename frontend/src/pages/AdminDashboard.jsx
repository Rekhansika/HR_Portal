import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function AdminDashboard() {
  const [leaves, setLeaves] = useState([]);

 const fetchLeaves = async () => {
  try {
    const res = await API.get("/leave");
    setLeaves(res.data);
  } catch {
    alert("Failed to fetch leaves ❌");
  }
};

useEffect(() => {
  fetchLeaves();
}, []);

  const updateLeave = async (id, status) => {
    try {
      await API.put(`/leave/${id}`, { status });
      fetchLeaves();
    } catch {
      alert("Update failed ❌");
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <h1 className="text-xl font-bold mb-4">
            Leave Approvals
          </h1>

          {leaves.map((l) => (
            <div key={l._id} className="card mb-3">
              <p><b>Reason:</b> {l.reason}</p>
              <p><b>Type:</b> {l.type}</p>
              <p><b>Status:</b> {l.status}</p>

              <div className="mt-2">
                <button
                  onClick={() => updateLeave(l._id, "Approved")}
                  className="btn btn-success mr-2"
                >
                  Approve
                </button>

                <button
                  onClick={() => updateLeave(l._id, "Rejected")}
                  className="btn btn-danger"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}