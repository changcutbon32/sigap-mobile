import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import MobileInput from "./pages/MobileInput";
import Dashboard from "./pages/Dashboard";
import Logs from "./pages/Logs"; 
import "leaflet/dist/leaflet.css";

function App() {
  return (
    <Router>
      <nav className="p-4 bg-gray-200 flex gap-4">
        <Link to="/">Input Aset</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/logs">Audit Trail</Link>
      </nav>

      <Routes>
        <Route path="/" element={<MobileInput />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/logs" element={<Logs />} />
      </Routes>
    </Router>
  );
}

export default App;
