import { Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { AppShell } from "../components/AppShell";
import { LoginPage } from "../pages/LoginPage";
import { SignupPage } from "../pages/SignupPage";
import { GroceryPage } from "../pages/GroceryPage";
import { DealsPage } from "../pages/DealsPage";
import { BudgetPage } from "../pages/BudgetPage";
import { AssistantPage } from "../pages/AssistantPage";
import { PantryPage } from "../pages/PantryPage";
import { MealsPage } from "../pages/MealsPage";
import { SettingsPage } from "../pages/SettingsPage";

export const AppRouter = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/signup" element={<SignupPage />} />
    <Route element={<ProtectedRoute />}>
      <Route path="/app" element={<AppShell />}>
        <Route index element={<Navigate to="grocery" replace />} />
        <Route path="grocery" element={<GroceryPage />} />
        <Route path="deals" element={<DealsPage />} />
        <Route path="budget" element={<BudgetPage />} />
        <Route path="assistant" element={<AssistantPage />} />
        <Route path="pantry" element={<PantryPage />} />
        <Route path="meals" element={<MealsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Route>
    <Route path="*" element={<Navigate to="/app" replace />} />
  </Routes>
);
