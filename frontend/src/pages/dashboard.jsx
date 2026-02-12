import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField
} from "@mui/material";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Dashboard() {
  const [balance, setBalance] = useState(0);
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchBalance = () => {
    api.get("/wallet")
      .then((res) => setBalance(res.data.balance))
      .catch(() => {});
  };

  useEffect(() => {
    fetchBalance();
  }, []);

  const handleAddFunds = async () => {
    setError("");
    setSuccess("");

    if (!amount || Number(amount) <= 0) {
      setError("Enter a valid amount");
      return;
    }

    try {
      const res = await api.post("/wallet/add-funds", {
        amount: Number(amount)
      });

      setSuccess("Funds added successfully");
      setBalance(res.data.balance);
      setAmount("");

      setTimeout(() => {
        setOpen(false);
        setSuccess("");
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add funds");
    }
  };

  return (
    <>
      {/* WALLET CARD */}
      <Card className="page-card">
        <CardContent>
          <Stack spacing={2} alignItems="center">
            <AccountBalanceWalletIcon
              color="primary"
              sx={{ fontSize: 50 }}
            />

            <Typography variant="h6" color="text.secondary">
              Wallet Balance
            </Typography>

            <Typography variant="h3" color="primary">
              ₹{balance}
            </Typography>

            <Button
              variant="contained"
              startIcon={<AddCircleOutlineIcon />}
              onClick={() => setOpen(true)}
            >
              Add Funds
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {/* ADD FUNDS DIALOG */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>Add Funds</DialogTitle>

        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            margin="normal"
            label="Amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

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
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddFunds}>
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
