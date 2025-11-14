import useAuth from "./hooks/useAuth";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const { user, initializing } = useAuth();

  if (initializing) return <p>Chargement...</p>;

  return user ? <Dashboard /> : <Login />;
}
