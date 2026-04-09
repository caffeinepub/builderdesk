import { ThemeProvider } from "next-themes";
import { useEffect } from "react";
import { Layout } from "./components/Layout";
import { AlertsPage } from "./pages/AlertsPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ExpensesPage } from "./pages/ExpensesPage";
import { LoginPage } from "./pages/LoginPage";
import { MaterialsPage } from "./pages/MaterialsPage";
import { useAppStore } from "./store/appStore";
import { useAuthStore } from "./store/authStore";

function DashboardShell() {
  const { activeSection } = useAppStore();

  const pageMap: Record<string, React.ReactNode> = {
    dashboard: <DashboardPage />,
    materials: <MaterialsPage />,
    expenses: <ExpensesPage />,
    alerts: <AlertsPage />,
  };

  return <Layout>{pageMap[activeSection] ?? <DashboardPage />}</Layout>;
}

export default function App() {
  const { isAuthenticated } = useAuthStore();

  // Force dark mode
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  if (!isAuthenticated) {
    return (
      <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem={false}
        forcedTheme="dark"
      >
        <LoginPage />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      forcedTheme="dark"
    >
      <DashboardShell />
    </ThemeProvider>
  );
}
