import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (user === "admin" && pass === "admin") navigate("/admin/app");
    else alert("Invalid credentials");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <form
        onSubmit={submit}
        className="bg-white/5 p-8 rounded-xl space-y-4 w-80">
        <h2 className="text-xl font-bold text-center">Admin Login</h2>
        <input
          value={user}
          onChange={(e) => setUser(e.target.value)}
          placeholder="Username"
          className="w-full rounded px-3 py-2 bg-black/30 border border-white/10"
        />
        <input
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="Password"
          className="w-full rounded px-3 py-2 bg-black/30 border border-white/10"
        />
        <button className="w-full bg-white text-black py-2 rounded font-semibold">
          Login
        </button>
      </form>
    </div>
  );
}
