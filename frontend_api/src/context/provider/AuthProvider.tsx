import AuthContext from "../AuthContext";

export default function AuthProvider({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <>
      <AuthContext.Provider value={{
        loggedInUser: null
      }}>
        {children}
      </AuthContext.Provider>
    </>
  );
}
