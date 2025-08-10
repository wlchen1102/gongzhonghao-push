import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Styles from "@/pages/Styles";
import Help from "@/pages/Help";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/styles" element={<Styles />} />
        <Route path="/help" element={<Help />} />
      </Routes>
    </Router>
  );
}
