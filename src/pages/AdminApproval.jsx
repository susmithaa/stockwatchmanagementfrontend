import { useEffect, useState } from "react";
import API from "../api/api";

export default function AdminApproval() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get("/auth/pending").then(res => setUsers(res.data));
  }, []);

  const approve = async (id) => {
    await API.put(`/auth/approve/${id}`);
    setUsers(users.filter(u => u._id !== id));
  };

  return (
    <div>
      <h2 className="text-2xl mb-4">Pending Approvals</h2>

      {users.map(user => (
        <div key={user._id} className="bg-white p-4 shadow mb-2 flex justify-between">
          <div>
            <p>{user.name}</p>
            <p>{user.email}</p>
          </div>
          <button
            onClick={() => approve(user._id)}
            className="bg-green-500 text-white px-4 py-2"
          >
            Approve
          </button>
        </div>
      ))}
    </div>
  );
}