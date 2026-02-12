import {
  Typography,
  Box,
  Divider,
  Avatar,
  Chip,
  Stack,
  Card,
  CardContent
} from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import EmailIcon from "@mui/icons-material/Email";
import FingerprintIcon from "@mui/icons-material/Fingerprint";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/user/profile")
      .then((res) => setProfile(res.data))
      .catch((err) =>
        setError(err.response?.data?.message || "Failed to load profile")
      );
  }, []);

  if (error) {
    return (
      <Box className="page-card">
        <Typography color="error" align="center">
          {error}
        </Typography>
      </Box>
    );
  }

  if (!profile) {
    return (
      <Box className="page-card">
        <Typography align="center">Loading profile...</Typography>
      </Box>
    );
  }

  return (
    <Card className="page-card">
      <CardContent>
        {/* HEADER */}
        <Stack spacing={1.5} alignItems="center">
          <Avatar
            sx={{
              width: 80,
              height: 80,
              bgcolor: "primary.main"
            }}
          >
            {profile.name.charAt(0).toUpperCase()}
          </Avatar>

          <Typography variant="h5">{profile.name}</Typography>

          <Typography color="text.secondary">
            {profile.email}
          </Typography>

          <Chip
            icon={profile.isActive ? <CheckCircleIcon /> : <CancelIcon />}
            label={profile.isActive ? "Active Account" : "Inactive Account"}
            color={profile.isActive ? "success" : "error"}
            size="small"
          />
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* DETAILS (INLINE ROWS) */}
        <Stack spacing={2} >
          {/* USER ID */}
          <Stack direction="row" spacing={2}  sx={{ pl: 8 }} alignItems="flex-start">
            <FingerprintIcon color="action" />
            <Typography sx={{ minWidth: 90 }} variant="subtitle2">
              User ID:
            </Typography>
            <Typography sx={{ wordBreak: "break-all" }} color="text.secondary">
              {profile.userId}
            </Typography>
          </Stack>

          {/* EMAIL */}
          <Stack direction="row" spacing={2} sx={{ pl: 8 }} alignItems="center">
            <EmailIcon color="action" />
            <Typography sx={{ minWidth: 90 }} variant="subtitle2">
              Email:
            </Typography>
            <Typography color="text.secondary">
              {profile.email}
            </Typography>
          </Stack>

          {/* JOINED DATE */}
          <Stack direction="row" spacing={2} sx={{ pl: 8 }} alignItems="center">
            <CalendarTodayIcon color="action" />
            <Typography sx={{ minWidth: 90 }} variant="subtitle2">
              Joined:
            </Typography>
            <Typography color="text.secondary">
              {new Date(profile.createdAt).toLocaleDateString()}
            </Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
