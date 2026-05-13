import { Route, Routes } from "react-router-dom";
import { AdminPage } from "./pages/AdminPage";
import { HomePage } from "./pages/HomePage";
import { DashboardPage } from "./pages/DashboardPage";
import { ScholarshipsPage } from "./pages/ScholarshipsPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/scholarships" element={<ScholarshipsPage />} />
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
  );
}
