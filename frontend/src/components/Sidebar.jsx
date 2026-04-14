import { Link } from "react-router-dom";

export default function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="w-64 h-screen bg-gradient-to-b from-indigo-500 to-purple-600 text-white p-5">
      <h2 className="text-xl font-bold mb-6">Dashboard</h2>

      <nav className="flex flex-col gap-3">
        <Link to="/dashboard">Home</Link>

        {user?.role === "employee" && (
          <>
            <Link to="/attendance">Attendance</Link>
            <Link to="/leave">Leave</Link>
          </>
        )}

        {user?.role === "admin" && (
          <>
            <Link to="/dashboard">Manage Leaves</Link>
          </>
        )}
      </nav>
    </div>
  );
}