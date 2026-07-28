import { Navigate, Route, Routes } from "react-router";

import ProtectedRoute from "../components/auth/ProtectedRoute";
import PublicRoute from "../components/auth/PublicRoute";
import PlaceholderPage from "../components/common/PlaceholderPage";
import AppLayout from "../components/layout/AppLayout";
import AuthLayout from "../components/layout/AuthLayout";

import Calendar from "../pages/Calendar";
import Dashboard from "../pages/Dashboard";
import Documentation from "../pages/Documentation";
import ForgotPassword from "../pages/ForgotPassword";
import Notes from "../pages/Notes";
import ResetPassword from "../pages/ResetPassword";
import Settings from "../pages/Settings";
import SignIn from "../pages/SignIn";
import SignUp from "../pages/SignUp";
import Statistics from "../pages/Statistics";
import Subjects from "../pages/Subjects";
import Tasks from "../pages/Task";
import About from "../pages/About";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* Public authentication routes */}
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/signin" element={<SignIn />} />

          <Route path="/signup" element={<SignUp />} />

          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>
      </Route>

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        {/*
          Full-page documentation route.

          This route is outside AppLayout, so the
          StudySprint application sidebar is hidden.
        */}
        <Route path="/documentation" element={<Documentation />} />

        {/*
          Main application routes.

          These pages use AppLayout and display
          the StudySprint sidebar and navigation.
        */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/tasks" element={<Tasks />} />

          <Route path="/statistics" element={<Statistics />} />

          <Route path="/subjects" element={<Subjects />} />

          <Route path="/calendar" element={<Calendar />} />

          <Route path="/notes" element={<Notes />} />

          <Route path="/settings" element={<Settings />} />

          <Route path="/about" element={<About />} />
        </Route>
      </Route>

      {/* Unknown route fallback */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default AppRoutes;
