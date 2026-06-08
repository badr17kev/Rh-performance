import { useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { enableMockApi, disableMockApi } from "../mock/mockApi";

export default function DemoLayout({ role, children }) {
  const [mockReady, setMockReady] = useState(false);

  useEffect(() => {
    enableMockApi(role);
    setMockReady(true);
    return () => {
      setMockReady(false);
      disableMockApi();
    };
  }, [role]);

  const mockUser = {
    id: `demo-${role}-123`,
    email: `${role}@test.ma`,
    user_metadata: { role: role },
    app_metadata: { provider: 'email' },
    role: "authenticated",
  };

  if (!mockReady) return null;

  return (
    <AuthContext.Provider 
      value={{ 
        session: { user: mockUser }, 
        user: mockUser, 
        loading: false, 
        signOut: () => window.location.href = '/' 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
