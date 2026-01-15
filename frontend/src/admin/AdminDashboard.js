import axios from "axios";
import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";

export default function AdminDashboard() {
  const [data, setData] = useState({});

  useEffect(() => {
    axios.get("http://localhost:5000/api/analytics", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    }).then(res => setData(res.data));
  }, []);

  return (
    <div className="flex">
      <AdminSidebar />
      <div className="ml-64 p-10 text-white">
        <h1 className="text-3xl mb-6">Dashboard</h1>
        <div className="grid grid-cols-4 gap-6">
          <Card title="Users" value={data.users} />
          <Card title="Crimes" value={data.crimes} />
          <Card title="Missing" value={data.missing} />
          <Card title="Avg Rating" value={data.avgRating?.toFixed(1)} />
        </div>
      </div>
    </div>
  );
}

const Card = ({ title, value }) => (
  <div className="bg-gray-800 p-6 rounded-xl shadow">
    <h3>{title}</h3>
    <p className="text-3xl font-bold">{value}</p>
  </div>
);
