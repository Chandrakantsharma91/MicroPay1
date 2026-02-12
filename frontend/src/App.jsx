import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Container } from "@mui/material";

import Login from "./pages/login";
import Register from "./pages/register";
import Profile from "./pages/profile";
import Dashboard from "./pages/dashboard";
import Transfer from "./pages/transfer";
import Transactions from "./pages/transactions";
import ProtectedRoute from "./components/protectedRoutes";
import Navbar from "./components/navbar";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Routes>
           <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute> }/>

          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/transfer" element={<ProtectedRoute><Transfer /></ProtectedRoute>} />
          <Route path="/transactions" element={<ProtectedRoute><Transactions /></ProtectedRoute>} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}
