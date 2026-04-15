import AITranslator from './pages/AITranslator';
import FirstAid from './pages/FirstAid';
import CostEstimator from './pages/CostEstimator';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import SymptomChecker from "./pages/SymptomChecker";
import Results from "./pages/Results";
import Emergency from "./pages/Emergency";
import DoctorDetail from "./pages/DoctorDetail";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/translator" element={<AITranslator />} />
        <Route path="/" element={<Home />} />
        <Route path="/costs" element={<CostEstimator />} />
        <Route path="/symptoms" element={<SymptomChecker />} />
        <Route path="/results" element={<Results />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/doctor/:id" element={<DoctorDetail />} />
        <Route path="/firstaid" element={<FirstAid />} />
      </Routes>
    </Router>
  );
}

export default App;