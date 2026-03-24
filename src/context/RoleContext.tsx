import React, { createContext, useContext, useState, ReactNode } from "react";

type Role = "patient" | "doctor";

interface RoleContextType {
  role: Role;
  setRole: (r: Role) => void;
  isDark: boolean;
  toggleDark: () => void;
}

const RoleContext = createContext<RoleContextType>({
  role: "patient",
  setRole: () => {},
  isDark: false,
  toggleDark: () => {},
});

export const useRole = () => useContext(RoleContext);

export const RoleProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<Role>("patient");
  const [isDark, setIsDark] = useState(false);

  const toggleDark = () => {
    setIsDark((d) => {
      const next = !d;
      document.documentElement.classList.toggle("dark", next);
      return next;
    });
  };

  return (
    <RoleContext.Provider value={{ role, setRole, isDark, toggleDark }}>
      {children}
    </RoleContext.Provider>
  );
};
