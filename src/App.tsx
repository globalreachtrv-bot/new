import React, { useState, createContext } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import BookPage from "./pages/BookPage";
import Admin from "./pages/Admin";
import Bookings from "./pages/Bookings";
import Users from "./pages/Users";
import Content from "./pages/Content";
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
          <Route path="/" element={<LandingPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/bookings" element={<Bookings />} />
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/content" element={<Content />} />
          <Route path="/admin/content/packages" element={<PackagesManagement />} />
        </Routes>
      </Router>
    </LanguageContext.Provider>
  );
};

export default App;
