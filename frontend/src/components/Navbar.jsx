import { useEffect, useState } from "react";
import API from "../services/api";

export default function Leave() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    const res = await API.get("/leave");
    setLeaves(res.data);
  };

  return (
    <div className="p-6">
      <div className="card">
        <h2 className="text-xl font-bold mb-2">My Leaves</h2>

        {leaves.map(l => (
          <p key={l._id}>
            {l.date} - {l.type} ({l.status})
          </p>
        ))}
      </div>
    </div>
  );
}