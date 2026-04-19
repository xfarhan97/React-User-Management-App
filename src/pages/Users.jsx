import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const API = "https://dummyjson.com/users";

export default function Users() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    const res = await fetch(API);
    const data = await res.json();

    let usersData = data.users || [];

    // 🔥 Apply updated user
    const updatedUser = JSON.parse(localStorage.getItem("updatedUser"));
    if (updatedUser) {
      usersData = usersData.map(u =>
        u.id === updatedUser.id ? updatedUser : u
      );
    }

    // 🔥 Get all newly added users
    const newUsers = JSON.parse(localStorage.getItem("newUsers")) || [];

    // Merge API users + new users
    usersData = [...usersData, ...newUsers];

    // 🔥 Remove duplicates
    usersData = usersData.filter(
      (user, index, self) =>
        index === self.findIndex(u => u.id === user.id)
    );

    setUsers(usersData);
  }

  async function deleteUser(id) {
    if (!confirm("Delete this user?")) return;

    await fetch(`${API}/${id}`, { method: "DELETE" });

    setUsers(users.filter(u => u.id !== id));
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">
      
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-700">
          User Dashboard
        </h1>

        <button
          onClick={() => navigate("/add-user")}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-600 transition"
        >
          + Add User
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {users.length === 0 ? (
          <p className="p-6">Loading...</p>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3">First</th>
                <th className="p-3">Last</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((u, i) => (
                <motion.tr
                  key={u.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-3">{u.firstName}</td>
                  <td className="p-3">{u.lastName}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">{u.phone}</td>

                  <td className="p-3 space-x-2">
                    <button
                      onClick={() => navigate(`/edit-user/${u.id}`)}
                      className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteUser(u.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}