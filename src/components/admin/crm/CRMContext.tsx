
import { createContext, useState, useContext, ReactNode } from "react";

type ActiveView = "analytics" | "customers" | "invoices" | "services";

interface CRMContextType {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
}

const CRMContext = createContext<CRMContextType>({
  activeView: "analytics",
  setActiveView: () => {},
});

export const useCRMContext = () => useContext(CRMContext);

interface CRMProviderProps {
  children: ReactNode;
}

export const CRMProvider: React.FC<CRMProviderProps> = ({ children }) => {
  const [activeView, setActiveView] = useState<ActiveView>("analytics");

  return (
    <CRMContext.Provider value={{ activeView, setActiveView }}>
      {children}
    </CRMContext.Provider>
  );
};
