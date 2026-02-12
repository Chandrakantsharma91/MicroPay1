import { TextField, Button, Typography, Box } from "@mui/material";
import { useState } from "react";
import api from "../api/axios";

export default function Transfer() {
  const [toUserId, setToUserId] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const send = async () => {
    setError("");
    setSuccess("");

    if (!toUserId || !amount) {
      setError("Receiver User ID and amount are required");
      return;
    }

    if (Number(amount) <= 0) {
      setError("Amount must be greater than 0");
      return;
    }

    try {
      const res = await api.post("/wallet/transfer", {
        toUserId,
        amount: Number(amount)
      });

      setSuccess(res.data.message || "Transfer successful");
      setToUserId("");
      setAmount("");
    } catch (err) {
      console.error("TRANSFER ERROR:", err);
      setError(
        err.response?.data?.message ||
        "Transfer failed"
      );
    }
  };

  return (
    <Box className="page-card">
      <Typography variant="h6">Transfer Money</Typography>

      {error && (
        <Typography color="error" sx={{ mt: 1 }}>
          {error}
        </Typography>
      )}

      {success && (
        <Typography color="success.main" sx={{ mt: 1 }}>
          {success}
        </Typography>
      )}

      <TextField
        fullWidth
        label="To User ID"
        margin="normal"
        value={toUserId}
        onChange={(e) => setToUserId(e.target.value)}
      />

      <TextField
        fullWidth
        label="Amount"
        type="number"
        margin="normal"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <Button
        variant="contained"
        className="full-width mt-2"
        onClick={send}
      >
        Send
      </Button>
    </Box>
  );
}
