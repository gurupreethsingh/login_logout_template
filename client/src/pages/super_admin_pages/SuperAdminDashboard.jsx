// src/pages/super_admin_pages/SuperAdminDashboard.jsx
import React, { useEffect, useState } from "react";
import { useAuth } from "../../managers/AuthManager";
import { Link } from "react-router-dom";

export const superAdminDashboardHero = {
  heroTitle: "",
  heroSubtitle: "",
  showHero: true,
};

export default function SuperAdminDashboard() {
  const { getAllUsers, user, logout } = useAuth();

  const [stats, setStats] = useState({
    totalUsers: 0,
    admins: 0,
    users: 0,
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const users = await getAllUsers();

        const total = users.length;
        const admins = users.filter((u) => u.role === "superadmin").length;
        const normalUsers = users.filter((u) => u.role === "user").length;

        setStats({
          totalUsers: total,
          admins,
          users: normalUsers,
        });
      } catch (err) {
        console.error("Failed to load stats");
      }
    };

    loadStats();
  }, []);

  const statCards = [
    { title: "Total Users", value: stats.totalUsers },
    { title: "Admins", value: stats.admins },
    { title: "Users", value: stats.users },
    { title: "Logged In Admin", value: user?.fullName || "-" },
  ];

  return (
    <div className="bg-gradient-to-b from-white via-slate-50 to-white px-6 py-10 mb-20">
      <div className="mx-auto max-w-6xl">
        {/* HEADER */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-semibold text-gray-900">
            Super Admin Dashboard
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Manage system users and monitor activity
          </p>
        </div>

        {/* STATS */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-900/10"
            >
              <div className="text-xs text-gray-500">{item.title}</div>
              <div className="mt-2 text-2xl font-bold text-gray-900">
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* ACTIONS */}
        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          <Link
            to="/all-users"
            className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Manage Users
          </Link>

          <Link
            to="/update-role"
            className="rounded-full border border-gray-200 px-5 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
          >
            Update Roles
          </Link>

          <button
            onClick={logout}
            className="rounded-full border border-red-200 px-5 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
