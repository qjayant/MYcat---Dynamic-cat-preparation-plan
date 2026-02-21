import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Onboarding from "./pages/Onboarding";
import StudyPlan from "./pages/StudyPlan";
import Analytics from "./pages/Analytics";
import Achievements from "./pages/Achievements";
import { StudyProvider, useStudy } from "./context/StudyContext";
import { ThemeProvider } from "./context/ThemeContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useStudy();

  if (loading)
    return (
      <div style={{ color: "white", textAlign: "center", marginTop: "50px" }}>
        Loading...
      </div>
    );

  if (!user) {
    return <Navigate to="/setup" replace />;
  }
  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/setup" element={<Onboarding />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="plan" element={<StudyPlan />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="achievements" element={<Achievements />} />
      </Route>
    </Routes>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <StudyProvider>
        <Router>
          <AppRoutes />
        </Router>
      </StudyProvider>
    </ThemeProvider>
  );
};

export default App;
