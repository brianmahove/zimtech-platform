import React, { useState } from "react";
import { api } from "../../services/api";
import { useAppContext } from "../../context/AppContext";
export default function LoginForm() {
  const { dispatch } = useAppContext();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [error, setError] = useState(null);

  const login = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/login", { email, password: pw });
      localStorage.setItem("token", data.token);
      dispatch({ type: "LOGIN", payload: data.user });
    } catch(err) { setError(err.response?.data?.error || "Failed"); }
  };

  return (
    <form onSubmit={login}>
      {error && <div style={{color: "red"}}>{error}</div>}
      <input value={email} onChange={e=>setEmail(e.target.value)} required placeholder="Email" />
      <input type="password" value={pw} onChange={e=>setPw(e.target.value)} required placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  );
}