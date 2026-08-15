import type React from "react";
import AuthContext from "../AuthContext";
import type { ILoginCredentials } from "../../pages/auth/LoginPage";
import axiosInstance from "../../lib/axios.config";
import Cookies from "js-cookie";
import type { IUserProfile } from "../../pages/auth/auth.contract";
import { useEffect, useState } from "react";

export default function AuthProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [loggedInUser, setLoggedInUser] = useState<IUserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const clearAuthState = () => {
    setLoggedInUser(null);
    Cookies.remove("_accesstoken", { path: "/" });
    Cookies.remove("_role", { path: "/" });
  };

  const getLoggedInUser = async (): Promise<IUserProfile | undefined> => {
    const token = Cookies.get("_accesstoken");

    if (!token) {
      clearAuthState();
      setIsLoading(false);
      return undefined;
    }

    try {
      const userResponse = await axiosInstance.get("/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      setLoggedInUser((userResponse as { data?: IUserProfile }).data ?? null)
      return (userResponse as { data?: IUserProfile }).data
    } catch (error) {
      console.log("Error fetching LoggedInUser Profile", error);
      clearAuthState();
      return undefined;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void getLoggedInUser();
  }, []);

  const login = async (
    credentials: ILoginCredentials,
  ): Promise<IUserProfile | undefined> => {
    try {
      setIsLoading(true);

      const response = await axiosInstance.post("/auth/login", {
        username: credentials.email,
        password: credentials.password,
      });
      console.log(response);

      const { token, role } = response.data;

      const isSecure = window.location.protocol === "https:";

      Cookies.set("_accesstoken", token, {
        expires: 1,
        path: "/",
        secure: isSecure,
        sameSite: "Lax",
      });

      Cookies.set("_role", role, {
        expires: 1,
        path: "/",
        secure: isSecure,
        sameSite: "Lax",
      });

      const userProfile = await getLoggedInUser();
      return userProfile;
    } catch (error) {
      console.log("Error while login.....", error);
      return undefined;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    clearAuthState();
  };

  return (
    <>
      <AuthContext.Provider
        value={{
          loggedInUser,
          isLoading,
          login,
          getLoggedInUser,
          logout,
        }}
      >
        {children}
      </AuthContext.Provider>
    </>
  );
}
