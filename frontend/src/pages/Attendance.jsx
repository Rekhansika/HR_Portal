import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Attendance() {
  const [summary, setSummary] = useState({
    total: 0,
    present: 0,
    absent: 0
  });

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const res = await API.get("/attendance/summary");
      setSummary(res.data);
    } catch {
      alert("Failed to load attendance ❌");
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <div className="card">
            <h2 className="text-xl font-bold mb-4">
              Attendance Summary
            </h2>

            <p>Total Days: {summary.total}</p>
            <p>Present: {summary.present}</p>
            <p>Absent: {summary.absent}</p>
          </div>
        </div>
      </div>
    </div>
  );
}