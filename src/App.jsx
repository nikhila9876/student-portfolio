import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard.jsx";
import Projects from "./pages/Projects.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Profile from "./pages/Profile";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile" element={<Profile />} />
<Route path="/admin" element={<Admin />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/portfolio" element={<Portfolio />} />
    </Routes>
  );
}

export default App;