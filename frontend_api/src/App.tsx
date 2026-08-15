import AppRouter from "./config/router.config";
import AuthProvider from "./context/provider/AuthProvider";

export function App() {
  return (
    <>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </>
  );
}
