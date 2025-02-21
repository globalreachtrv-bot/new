
import React, { useState, createContext } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Admin from "./pages/Admin";
import PackagesManagement from "./pages/PackagesManagement";

export const LanguageContext = createContext({
  isEnglish: true,
  setIsEnglish: (isEnglish: boolean) => {},
});

export const App = () => {
  const [isEnglish, setIsEnglish] = useState(true);

  return (
    <LanguageContext.Provider value={{ isEnglish, setIsEnglish }}>
      <Router>
        <Routes>
          <Route path="/" element={<Admin />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/content/packages" element={<PackagesManagement />} />
        </Routes>
      </Router>
    </LanguageContext.Provider>
  );
};

export default App;
