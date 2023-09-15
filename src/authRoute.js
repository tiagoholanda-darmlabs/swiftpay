import { useEffect } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";

const ProtectedRoutes = () => {
  const jwt = localStorage.getItem("token");
  const isAuth = jwt ? true : false;
  const navigate = useNavigate();


  useEffect(() => {
    if (jwt) {
        return
    } else {
        navigate("/")
    }
  }, [jwt]);
  return isAuth ? <Outlet /> : <Navigate to="/" />;
};

export default ProtectedRoutes;
