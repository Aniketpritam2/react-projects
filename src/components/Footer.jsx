import useTheme from "./useTheme";
import { Link } from "react-router-dom";

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer
      className={`p-10 sticky w-full ${theme === "dark" ? "dark" : "light"}`}
      style={{
        backgroundColor: "var(--bg-primary)",
        borderColor: "var(--border)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Grid Layout */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3
              className="font-['Poppins'] font-semibold mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              RecipeReveal
            </h3>
            <p
              className="font-['Lato'] text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              Unlock Your Culinary Journey with authentic Indian recipes and
              detailed cooking guidance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="font-['Poppins'] font-medium mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { name: "Home", path: "/" },
                { name: "All Recipes", path: "/recipes" },
                { name: "About Us", path: "/about" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="font-['Lato'] text-sm transition-colors hover:text-orange-600"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4
              className="font-['Poppins'] font-medium mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Categories
            </h4>
            <ul className="space-y-2">
              {["Vegan", "Non-Veg", "High Protein", "Quick Meals"].map(
                (category) => (
                  <li key={category}>
                    <span
                      className="font-['Lato'] text-sm cursor-pointer hover:text-orange-600"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {category}
                    </span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4
              className="font-['Poppins'] font-medium mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Connect
            </h4>
            <ul className="space-y-2">
              {["Instagram", "Facebook", "Twitter", "YouTube"].map((social) => (
                <li key={social}>
                  <a
                    href="#"
                    className="font-['Lato'] text-sm hover:text-orange-600 transition-colors"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {social}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t" style={{ borderColor: "var(--border)" }}>
          <p
            className="font-['Lato'] text-sm text-center"
            style={{ color: "var(--text-secondary)" }}
          >
            © 2025 RecipeReveal. All rights reserved. Made with ❤️ for food lovers.
          </p>
        </div>
      </div>
    </footer>
  );
}
