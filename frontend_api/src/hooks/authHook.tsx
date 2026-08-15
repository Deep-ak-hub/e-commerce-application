import { useContext } from "react";
import AuthContext, { type IAuthContext } from "../context/AuthContext";

export const useAuth = (): IAuthContext => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};
