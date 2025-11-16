import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PoolPage from "./pages/PoolPage"; // Create this similarly (see earlier answers)

function App() {
  return (
    <Router>
      {/* You can keep a top navbar here or inside each page as you prefer */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pools" element={<PoolPage />} />
      </Routes>
    </Router>
  );
}

export default App;
