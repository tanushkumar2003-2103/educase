import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingScreen from "./components/LandingScreen";
import SignupScreen from "./components/SignupScreen";
import LoginScreen from "./components/LoginScreen";
import AccountSettings from "./components/AccountSettings";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingScreen />} />
        <Route path="/signup" element={<SignupScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/dashboard" element={<AccountSettings />} />

      </Routes>
    </Router>
  );
}

export default App;