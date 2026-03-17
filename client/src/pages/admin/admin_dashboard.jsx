import { Link } from "react-router-dom";
import AdminSidebar from "../../components/admin/admin_sidebar";

export default function AdminDashboard() {

  return (
    <div className="flex h-screen bg-gray-100">

      {/* Sidebar */}
      <AdminSidebar />

      {/* Content */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Header */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-6">

          <div className="text-sm text-gray-500 flex items-center gap-2">
            <span>Admin</span>
            <span className="material-icons-round text-gray-400">chevron_right</span>
            <span className="text-indigo-600 font-semibold">Dashboard</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="material-icons-round text-gray-500 cursor-pointer">
              notifications
            </span>

            <img
              className="h-8 w-8 rounded-full"
              src="https://i.pravatar.cc/100?img=12"
              alt="admin"
            />
          </div>

        </header>


        {/* Main */}
        <main className="flex-1 overflow-y-auto p-8 space-y-8">

          {/* Title */}
          <div>
            <h1 className="text-2xl font-bold">
              Dashboard Overview
            </h1>

            <p className="text-gray-500 text-sm mt-1">
              Welcome back Admin 👋 — Here’s what’s happening today.
            </p>
          </div>


          {/* Stats */}
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

            <StatCard
              icon="groups"
              title="Total Users"
              value="1,284"
              color="bg-indigo-50 text-indigo-600"
            />

            <StatCard
              icon="route"
              title="Career Paths"
              value="42"
              color="bg-purple-50 text-purple-600"
            />

            <StatCard
              icon="school"
              title="Enrollments"
              value="3,920"
              color="bg-blue-50 text-blue-600"
            />

            <StatCard
              icon="payments"
              title="Platform Type"
              value="Free Plan"
              color="bg-green-50 text-green-600"
            />

          </div>


          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border">

            <h2 className="font-bold text-lg mb-6">
              Quick Actions
            </h2>

            <div className="grid md:grid-cols-3 gap-4">

              <Link
                to="/admin/add-user"
                className="p-5 rounded-xl border hover:border-indigo-600 hover:bg-indigo-50 flex items-center gap-3"
              >
                <span className="material-icons-round text-indigo-600">
                  person_add
                </span>
                <span className="font-semibold text-sm">
                  Add New User
                </span>
              </Link>

              <Link
                to="/admin/career-path"
                className="p-5 rounded-xl border hover:border-indigo-600 hover:bg-indigo-50 flex items-center gap-3"
              >
                <span className="material-icons-round text-indigo-600">
                  route
                </span>
                <span className="font-semibold text-sm">
                  Manage Career Paths
                </span>
              </Link>

              <Link
                to="/admin/content"
                className="p-5 rounded-xl border hover:border-indigo-600 hover:bg-indigo-50 flex items-center gap-3"
              >
                <span className="material-icons-round text-indigo-600">
                  library_books
                </span>
                <span className="font-semibold text-sm">
                  Manage Content
                </span>
              </Link>

            </div>

          </div>


          {/* Activity */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border">

            <h2 className="font-bold text-lg mb-6">
              Recent Activity
            </h2>

            <ul className="space-y-4 text-sm">

              <li className="flex justify-between">
                <span className="text-gray-500">
                  New user registered — Rahul Sharma
                </span>
                <span className="text-xs text-gray-400">
                  2 min ago
                </span>
              </li>

              <li className="flex justify-between">
                <span className="text-gray-500">
                  Frontend Path updated
                </span>
                <span className="text-xs text-gray-400">
                  1 hr ago
                </span>
              </li>

              <li className="flex justify-between">
                <span className="text-gray-500">
                  New certificate issued
                </span>
                <span className="text-xs text-gray-400">
                  Today
                </span>
              </li>

            </ul>

          </div>

        </main>

      </div>
    </div>
  );
}


function StatCard({ icon, title, value, color }) {
  return (
    <div className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md">

      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          <span className="material-icons-round">{icon}</span>
        </div>
        <span className="text-xs text-green-600 font-semibold">
          +12%
        </span>
      </div>

      <h2 className="text-2xl font-bold">
        {value}
      </h2>

      <p className="text-sm text-gray-500">
        {title}
      </p>

    </div>
  );
}