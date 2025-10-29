import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  console.log("IN protected route");

  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
