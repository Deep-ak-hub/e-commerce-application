import { createContext } from "react";



const AuthContext = createContext({
    loggedInUser: null
})

export default AuthContext