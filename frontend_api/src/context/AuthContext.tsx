import { createContext } from "react";
import type { IUserProfile } from "../pages/auth/auth.contract";
import type { ILoginCredentials } from "../pages/auth/LoginPage";

export interface IAuthContext {
    loggedInUser: null | IUserProfile
    isLoading: boolean
    login: (credentials: ILoginCredentials) => Promise<IUserProfile | undefined>
    getLoggedInUser: () => Promise<IUserProfile | undefined>
    logout: () => void
}

const AuthContext = createContext<IAuthContext | undefined>(undefined)

export default AuthContext