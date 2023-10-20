import React, { useState, createContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const recoveredUser = localStorage.getItem("user");

    if (recoveredUser) {
      setUser(JSON.parse(recoveredUser));
    }

    setLoading(false);
  }, []);

  const api = axios.create({
    baseURL: "http://localhost:8080/",
  });
  console.log(process.env.REACT_APP_HOST);
  const login = async (cpf, password) => {
    await api
      .post("login/v1/", { cpf, password })
      .then((e) => {
        const loggedUser = { cpf };
        const token = e.data;

        localStorage.setItem("user", JSON.stringify(loggedUser));
        localStorage.setItem("token", token);

        api.defaults.headers.Authorization = token;
        toast.success("Login realizado com sucesso!", {
          position: "top-right",
          theme: "colored",
          draggable: false,
          pauseOnHover: false,
          hideProgressBar: true,
          autoClose: 1500,
        });
        setUser(loggedUser);
        setTimeout(() => {
          navigate("/home");
        }, 1000);
      })
      .catch(() => {
        toast.error("Login não autorizado!", {
          position: "top-right",
          theme: "colored",
          draggable: false,
          pauseOnHover: false,
          hideProgressBar: true,
          autoClose: 1500,
        });
      });
  };
  const logout = () => {
    console.log("logout");
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    api.defaults.headers.Authorization = null;
    setUser(null);
    navigate("/");
  };
  return (
    <AuthContext.Provider
      value={{ authenticated: !!user, user, loading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
