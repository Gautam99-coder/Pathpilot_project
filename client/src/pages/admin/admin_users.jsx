import { useState } from "react";
import { Link } from "react-router-dom";
import AdminSidebar from "../../components/admin/admin_sidebar";

export default function AdminUsers() {

  const [viewUser, setViewUser] = useState(null);
  const [editUser, setEditUser] = useState(null);

  const users = [
    {
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      role: "Student",
      status: "Active",
      id: "PP101",
      course: "MERN Stack",
      phone: "+91 9876543210",
      date: "Feb 15, 2024",
      img: "https://i.pravatar.cc/100?img=1"
    }
  ];

  return (
    <div className="flex h-screen bg-gray-100">

      <AdminSidebar />

      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Header */}
        <header className="h-16 bg-white border-b flex items-center px-6 text-sm text-gray-500">
          Admin
          <span className="material-icons-round mx-1 text-gray-400">chevron_right</span>
          <span className="text-indigo-600 font-semibold">Manage Users</span>
        </header>

        <main className="flex-1 overflow-y-auto p-6">

          {/* Title */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold">Manage Users</h1>

            <Link
              to="/admin/add-user"
              className="px-5 py-2 bg-indigo-600 text-white rounded-xl flex items-center gap-2 hover:bg-indigo-700"
            >
              <span className="material-icons-round">person_add</span>
              Add User
            </Link>
          </div>


          {/* Table */}
          <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">

            <table className="w-full text-sm">

              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-6 py-4 text-left">User</th>
                  <th className="px-6 py-4 text-left">Email</th>
                  <th className="px-6 py-4 text-left">Role</th>
                  <th className="px-6 py-4 text-left">Status</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>

                {users.map((u, i) => (

                  <tr key={i} className="border-t">

                    <td className="px-6 py-4 flex items-center gap-3">
                      <img src={u.img} className="w-10 h-10 rounded-full border"/>
                      <div>
                        <p className="font-bold">{u.name}</p>
                        <p className="text-xs text-indigo-600 font-mono">{u.id}</p>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {u.email}
                    </td>

                    <td className="px-6 py-4">
                      {u.role}
                    </td>

                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-bold">
                        {u.status}
                      </span>
                    </td>

                    <td className="px-6 py-4">

                      <div className="flex justify-center gap-3">

                        <button
                          onClick={() => setViewUser(u)}
                          className="p-2 bg-blue-50 text-blue-600 rounded-lg"
                        >
                          <span className="material-icons-round text-sm">
                            visibility
                          </span>
                        </button>

                        <button
                          onClick={() => setEditUser(u)}
                          className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"
                        >
                          <span className="material-icons-round text-sm">
                            edit
                          </span>
                        </button>

                        <button className="p-2 bg-red-50 text-red-600 rounded-lg">
                          <span className="material-icons-round text-sm">
                            delete
                          </span>
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </main>
      </div>


      {/* VIEW MODAL */}
      {viewUser && (
        <Modal close={() => setViewUser(null)}>

          <h2 className="text-xl font-bold mb-4">
            User Profile
          </h2>

          <p><b>Name:</b> {viewUser.name}</p>
          <p><b>Email:</b> {viewUser.email}</p>
          <p><b>Role:</b> {viewUser.role}</p>
          <p><b>Course:</b> {viewUser.course}</p>
          <p><b>Phone:</b> {viewUser.phone}</p>
          <p><b>Joined:</b> {viewUser.date}</p>

        </Modal>
      )}


      {/* EDIT MODAL */}
      {editUser && (
        <Modal close={() => setEditUser(null)}>

          <h2 className="text-xl font-bold mb-6">
            Edit User
          </h2>

          <input
            defaultValue={editUser.name}
            className="border w-full p-2 mb-4 rounded"
          />

          <input
            defaultValue={editUser.email}
            className="border w-full p-2 mb-4 rounded"
          />

          <button
            className="bg-indigo-600 text-white px-6 py-2 rounded"
          >
            Save Changes
          </button>

        </Modal>
      )}

    </div>
  );
}


function Modal({ children, close }) {

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white p-8 rounded-xl w-96">

        {children}

        <button
          onClick={close}
          className="mt-6 text-gray-500"
        >
          Close
        </button>

      </div>

    </div>
  );
}