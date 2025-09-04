import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Admin = {
  id: string;
  userName: string;
  role: string;
  token: string;
};

type AdminAuthContextType = {
  admin: Admin | null;
  login: (data: Admin) => void;
  logout: () => void;
};

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export const AdminAuthProvider = ({ children }: { children: ReactNode }) => {
  const [admin, setAdmin] = useState<Admin | null>(null);

  useEffect(() => {
    const storedAdmin = localStorage.getItem("admin");
    if (storedAdmin) {
      setAdmin(JSON.parse(storedAdmin));
    }
  }, []);

  const login = (data: Admin) => {
    setAdmin(data);
    localStorage.setItem("admin", JSON.stringify(data));
    localStorage.setItem("adminToken", data.token);
  };

  const logout = () => {
    setAdmin(null);
    localStorage.clear();
  };

  return (
    <AdminAuthContext.Provider value={{ admin, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return context;
};
