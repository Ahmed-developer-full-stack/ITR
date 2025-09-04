import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ allowedRole }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const admin = JSON.parse(localStorage.getItem("admin"));

  if (!user && !admin) {
    if (allowedRole === "Admin") {
      return <Navigate to="/admin-login" replace />;
    } else {
      return <Navigate to="/login" replace />;
    }
  }

  if (allowedRole === "Admin") {
    if (!admin || admin.role !== "Admin") {
      return <Navigate to="/admin-login" replace />;
    }
  }

  if (allowedRole === "User") {
    if (!user || user.role !== "User") {
      return <Navigate to="/login" replace />;
    }
  }

  return <Outlet />;
};

export default ProtectedRoute;
