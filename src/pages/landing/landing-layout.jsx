/*src/pages/landing/landing-layout.jsx*/
import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import useTheme from "../../components/useTheme";

const LandingLayout = () => {
   const { theme,setTheme } = useTheme();
  return (
    <div>
      
      <Header />
       <main className={`bg-white text-black ${theme === "dark" ? "dark" : "light"}`} >
      <Outlet />
      </main>
      <Footer />
      
    </div>
  );
};

export default LandingLayout;