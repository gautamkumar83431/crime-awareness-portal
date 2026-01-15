import { Link } from "react-router-dom";

export default function AdminSidebar() {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-5 fixed">
      <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
      <nav className="flex flex-col gap-4">
        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/users">Users</Link>
        <Link to="/admin/crimes">Crimes</Link>
        <Link to="/admin/missing">Missing</Link>
        <Link to="/admin/feedbacks">Feedbacks</Link>
        <Link to="/admin/analytics">Analytics</Link>
      </nav>
    </div>
  );
}
