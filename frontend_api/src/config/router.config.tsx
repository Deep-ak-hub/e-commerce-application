import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { lazy, Suspense, type ReactNode } from "react";
import Cookies from "js-cookie";
import RegisterSuccessPage from "../pages/auth/RegisterSuccessPage";
import { useAuth } from "../hooks/authHook";
import ErrorPage from "../pages/ErrorPage";

const LoginPage = lazy(() => import("../pages/auth/LoginPage"));
const RegisterPage = lazy(() => import("../pages/auth/RegisterPage"));
const ForgetPasswordPage = lazy(
  () => import("../pages/auth/ForgetPasswordPage"),
);
const AuthLayoutPage = lazy(() => import("../pages/layouts/AuthLayoutPage"));
const AdminLayoutPage = lazy(() => import("../pages/layouts/AdminLayoutPage"));
const AdminDashboardPage = lazy(
  () => import("../pages/admin/AdminDashboardPage"),
);
const ActivationPage = lazy(() => import("../pages/auth/ActivationPage"));
const Products = lazy(() => import("../pages/product/ProductsPage"));

const AuthRedirect = ({ children }: { children: ReactNode }) => {
  const { loggedInUser, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (loggedInUser) {
    const role = loggedInUser.role?.toLowerCase();
    const targetRoute =
      role === "admin"
        ? "/admin"
        : role === "seller"
          ? "/dashboard"
          : "/products";

    return <Navigate to={targetRoute} replace />;
  }

  return <>{children}</>;
};

const ProtectedRoute = ({
  allowedRoles,
  children,
}: {
  allowedRoles?: string[];
  children: ReactNode;
}) => {
  const { loggedInUser, isLoading } = useAuth();
  const location = useLocation();
  const token = Cookies.get("_accesstoken");

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!token || !loggedInUser) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }

  const userRole = loggedInUser.role?.toLowerCase();

  if (allowedRoles && !allowedRoles.includes(userRole ?? "")) {
    return (
      <ErrorPage
        code={404}
        message="This route is not available for your role."
        buttonTitle="Go Back"
      />
    );
  }

  return <>{children}</>;
};

const AppRouter = () => (
  <BrowserRouter>
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<AuthRedirect><AuthLayoutPage /></AuthRedirect>}>
          <Route index={true} element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="forget-password" element={<ForgetPasswordPage />} />
          <Route path="register-success" element={<RegisterSuccessPage />} />
          <Route path="verify/:token" element={<ActivationPage />} />
        </Route>

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLayoutPage />
            </ProtectedRoute>
          }
        >
          <Route index={true} element={<AdminDashboardPage />} />
        </Route>

        <Route
          path="/products"
          element={
            <ProtectedRoute allowedRoles={["customer", "seller", "admin"]}>
              <Products />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default AppRouter;
