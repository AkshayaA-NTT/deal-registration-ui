import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DealFormPage from "./pages/DealFormPage";
import SpocSelectionPage from "./pages/SpocSelectionPage";
import ConfirmationPage from "./pages/ConfirmationPage";
import RegisterPage from "./pages/RegisterPage";


function NavigationWrapper() {
  const navigate = useNavigate();
  return (
    <Routes>
      <Route path="/" element={<LoginPage onLogin={() => navigate("/deal")} />} />
        <Route path="/login" element={<LoginPage onLogin={() => navigate("/deal")} />} />
      <Route path="/deal" element={<DealFormPage />} />
      <Route path="/spocs" element={<SpocSelectionPage />} />
      <Route path="/confirmation" element={<ConfirmationPage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <NavigationWrapper />
    </BrowserRouter>
  );
}
