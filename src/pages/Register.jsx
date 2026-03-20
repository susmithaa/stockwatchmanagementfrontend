import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({});
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await register(form);

    alert(res.message);   

    navigate("/login");
  } catch (err) {
    alert(err.response?.data?.message || "Error");
  }
};

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 shadow rounded w-96">
        <h2 className="text-2xl mb-4 font-bold">Register</h2>

        <input type="text" placeholder="Name"
          className="w-full border p-2 mb-4"
          onChange={(e)=>setForm({...form,name:e.target.value})} />

        <input type="email" placeholder="Email"
          className="w-full border p-2 mb-4"
          onChange={(e)=>setForm({...form,email:e.target.value})} />

        <input type="password" placeholder="Password"
          className="w-full border p-2 mb-4"
          onChange={(e)=>setForm({...form,password:e.target.value})} />

        <select
          className="w-full border p-2 mb-4"
          onChange={(e)=>setForm({...form,role:e.target.value})}
        >
          <option value="manager">Manager</option>
          <option value="admin">Admin</option>
        </select>

        <button className="bg-black text-white w-full p-2">
          Register
        </button>
      </form>
    </div>
  );
}