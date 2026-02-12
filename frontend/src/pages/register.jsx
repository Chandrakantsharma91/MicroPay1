// src/pages/Register.jsx
import { TextField, Button, Typography, Box } from "@mui/material";
import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    console.log("REGISTER CLICKED", { name, email, password });

    try {
      const res = await api.post("/auth/register", {
        name,
        email,
        password
      });

      console.log("REGISTER RESPONSE:", res.data);

      setSuccess(res.data.message || "Registration successful");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      console.error("REGISTER ERROR:", err);
      setError(
        err.response?.data?.message ||
        err.message ||
        "Registration failed"
      );
    }
  };

  return (
    <Box className="page-card">
      <Typography variant="h5" className="center-text">
        Register
      </Typography>

      {error && (
        <Typography color="error" className="center-text mt-2">
          {error}
        </Typography>
      )}

      {success && (
        <Typography color="success.main" className="center-text mt-2">
          {success}
        </Typography>
      )}

      <form onSubmit={submit}>
        <TextField
          fullWidth
          label="Name"
          margin="normal"
          value={name}                    // ✅ FIX
          onChange={(e) => setName(e.target.value)}
        />

        <TextField
          fullWidth
          label="Email"
          margin="normal"
          value={email}                   // ✅ FIX
          onChange={(e) => setEmail(e.target.value)}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          value={password}                // ✅ FIX
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button
          type="submit"
          variant="contained"
          className="full-width mt-2"
        >
          Register
        </Button>
      </form>

      <Typography className="center-text mt-2">
        Already have an account? <Link to="/login">Login</Link>
      </Typography>
    </Box>
  );
}
