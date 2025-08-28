import { createContext, useContext, useState, ReactNode } from 'react';

type UserRole = 'Owner' | 'Staff' | 'Customer';

interface User {
  name: string;
  role: UserRole;
}

interface RoleContextType {
  currentUser: User;
  switchRole: (role: UserRole) => void;
  canAccess: (requiredRole: UserRole[]) => boolean;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User>({
    name: "John Smith",
    role: "Owner"
  });

  const switchRole = (role: UserRole) => {
    const names = {
      Owner: "John Smith",
      Staff: "Priya Sharma", 
      Customer: "Guest User"
    };
    
    setCurrentUser({ name: names[role], role });
  };

  const canAccess = (requiredRoles: UserRole[]) => {
    return requiredRoles.includes(currentUser.role);
  };

  return (
    <RoleContext.Provider value={{ currentUser, switchRole, canAccess }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}
