// src/pages/Login.jsx
import { TextField, Button, Typography, Box } from "@mui/material";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    console.log("LOGIN CLICKED", { email, password });

    try {
      const res = await api.post("/auth/login", {
        email,
        password
      });

      console.log("LOGIN RESPONSE:", res.data);

      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch (err) {
      console.error("LOGIN ERROR:", err);
      setError(
        err.response?.data?.message ||
        err.message ||
        "Login failed"
      );
    }
  };

  return (
    <Box className="page-card">
      <Typography variant="h5" className="center-text">
        Login
      </Typography>

      {error && (
        <Typography color="error" className="center-text mt-2">
          {error}
        </Typography>
      )}

      <form onSubmit={submit}>
        <TextField
          fullWidth
          label="Email"
          margin="normal"
          value={email}                 // ✅ FIX
          onChange={(e) => setEmail(e.target.value)}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          value={password}              // ✅ FIX
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button
          type="submit"
          variant="contained"
          className="full-width mt-2"
        >
          Login
        </Button>
      </form>

      <Typography className="center-text mt-2">
        No account? <Link to="/register">Register</Link>
      </Typography>
    </Box>
  );
}
