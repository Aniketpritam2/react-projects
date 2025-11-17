/*Header.jsx*/
import { ChefHat } from "lucide-react";
import { NavLink } from "react-router-dom";
import useTheme from '../components/useTheme.js';
import {Link} from 'react-router-dom';
import {Button} from '/src/components/ui/Button'

function Header() {
   const { theme,setTheme } = useTheme();
  return (
    <header className={` sticky z-10 top-0 overflow-hidden bg-white ${theme === "dark" ? "dark" : "light"}`}>
    <nav
      className="sticky top-0 z-50 border-b"
      style={{
        backgroundColor: "var(--bg-primary)",
        borderColor: "var(--border)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: "var(--brand-primary)",
              }}
            >
              <ChefHat className="w-6 h-6 text-text-primary" />
            </div>
            <div>
              <h1
                className="font-['Poppins'] font-semibold"
                style={{
                  color: "var(--text-primary)",
                  fontSize: "1.25rem",
                }}
              >
                EasyRecipe
              </h1>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Unlock Your Culinary Journey
              </p>
            </div>
          </div>

          <div className="flex justify-center items-center gap-12">
            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              <NavLink
                to="/"
                className={`font-['Lato'] font-medium transition-colors px-4 py-2 bg-amber-500 text-black rounded-full ${({ isActive }) =>
                    isActive ? "active-link" : "inactive-link"}`}
              >
                Home
              </NavLink>
              <Link to="/recipes">
                                <Button className="outline font-['Lato'] font-medium transition-colors px-4 py-2 bg-amber-500 text-black rounded-full">All Recipes</Button>
                              </Link>
              
              
            </div>
            <div
            
            >
              <button
                className="inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap text-sm 
              font-medium transition-all disabled:pointer-events-none disabled:opacity-50 
              [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*='size-'])]:size-4 shrink-0 
              [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 
              focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 
              aria-invalid:border-destructive hover:bg-accent hover:text-accent-foreground 
              dark:hover:bg-accent/50 size-9 rounded-full"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              >
                💡
              </button>
            </div>

            {/* Dark Mode Toggle */}
          </div>
        </div>
      </div>
    </nav>
    </header>
  );
};

export default Header;
