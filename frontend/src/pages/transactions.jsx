import {
  Typography,
  Box,
  Card,
  CardContent,
  Stack,
  Chip,
  Divider
} from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Transactions() {
  const [txs, setTxs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await api.get("/transactions");
        setTxs(res.data || []);
      } catch (err) {
        console.error("FETCH TX ERROR:", err);
        setError(
          err.response?.data?.message ||
          "Failed to load transactions"
        );
      }
    };

    fetchTransactions();
  }, []);

  const getTxIcon = (type) => {
    if (type === "ADD_FUNDS") return <ArrowDownwardIcon color="success" />;
    if (type === "DEDUCT_FUNDS") return <ArrowUpwardIcon color="error" />;
    return <SwapHorizIcon color="primary" />;
  };

  const getTxColor = (type) => {
    if (type === "ADD_FUNDS") return "success";
    if (type === "DEDUCT_FUNDS") return "error";
    return "primary";
  };

  return (
    <Box className="page-card">
      <Typography variant="h6" gutterBottom>
        Transaction History
      </Typography>

      {error && (
        <Typography color="error" sx={{ mt: 1 }}>
          {error}
        </Typography>
      )}

      {!error && txs.length === 0 && (
        <Typography color="text.secondary" sx={{ mt: 2 }}>
          No transactions found
        </Typography>
      )}

      <Stack spacing={2} sx={{ mt: 2 }}>
        {txs.map((tx) => (
          <Card key={tx._id} variant="outlined">
            <CardContent>
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
              >
                {/* LEFT */}
                <Stack direction="row" spacing={1} alignItems="center">
                  {getTxIcon(tx.type)}
                  <Typography variant="subtitle1">
                    {tx.type.replace("_", " ")}
                  </Typography>
                </Stack>

                {/* RIGHT */}
                <Typography
                  variant="h6"
                  color={getTxColor(tx.type) + ".main"}
                >
                  ₹{tx.amount}
                </Typography>
              </Stack>

              <Divider sx={{ my: 1 }} />

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Chip
                  label={tx.status}
                  size="small"
                  color={
                    tx.status === "SUCCESS"
                      ? "success"
                      : tx.status === "FAILED"
                      ? "error"
                      : "warning"
                  }
                />

                <Typography variant="caption" color="text.secondary">
                  {new Date(tx.createdAt).toLocaleString()}
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
