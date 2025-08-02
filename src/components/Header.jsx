// components/Header.jsx
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-[#0F172A] text-gray-800 dark:text-white shadow-md px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
          <img
          src="/logo.png"
          alt="TimeWise Logo"
          className="w-10 h-10 object-contain"
        />
        <h1 className="text-2xl font-bold text-blue-600">TimeWise</h1>
      </div>

      <button
        onClick={toggleTheme}
        className="p-2 border rounded-full dark:border-white border-black hover:scale-105 transition"
      >
        {theme === "dark" ? <Sun className="text-yellow-400" /> : <Moon />}
      </button>
    </header>
  );
};

export default Header;
