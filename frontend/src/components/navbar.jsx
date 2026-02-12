import { AppBar, Toolbar, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import IconButton from "@mui/material/IconButton";


export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography sx={{ flexGrow: 1 }}>MicroPay</Typography>
        <Button color="inherit" onClick={() => navigate("/")}>Dashboard</Button>
        <Button color="inherit" onClick={() => navigate("/transactions")}>Transactions</Button>
        <Button color="inherit" onClick={() => navigate("/transfer")}>Transfer</Button>
        <Button color="inherit" onClick={() => navigate("/profile")}>Profile</Button>
        <Button color="inherit" onClick={logout}>Logout</Button>
      </Toolbar>
    </AppBar>
  );
}
