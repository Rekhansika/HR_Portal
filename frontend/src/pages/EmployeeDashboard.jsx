import { useEffect } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function EmployeeDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  // 🔔 Reminder after 8 hrs
  useEffect(() => {
    const timer = setTimeout(() => {
      alert("Reminder: Don't forget to check-out!");
    }, 1000 * 60 * 60 * 8);

    return () => clearTimeout(timer);
  }, []);

  const checkIn = () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        await navigator.mediaDevices.getUserMedia({ video: true });

        await API.post("/attendance/checkin", {
          location: {
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude
          }
        });

        alert("Checked In ✅");
      } catch {
        alert("Permission denied ❌");
      }
    });
  };

  const checkOut = async () => {
    try {
      await API.post("/attendance/checkout");
      alert("Checked Out ✅");
    } catch {
      alert("Check-out failed ❌");
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <h1 className="text-xl font-bold mb-4">
            Welcome {user.name}
          </h1>

          <div className="flex gap-4">
            <button onClick={checkIn} className="btn btn-success">
              Check In
            </button>

            <button onClick={checkOut} className="btn btn-primary">
              Check Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}