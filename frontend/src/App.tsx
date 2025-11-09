
import { Routes, Route } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import SubscriptionPage from "./pages/SubscriptionPage";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/subscription" element={<SubscriptionPage />} />
      </Routes>
    </>
  );
};

export default App;
