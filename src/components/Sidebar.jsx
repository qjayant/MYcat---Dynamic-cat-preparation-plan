import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Award,
  Sun,
  Moon,
} from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const Sidebar = () => {
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/" },
    { icon: BookOpen, label: "Study Plan", path: "/plan" },
    { icon: BarChart2, label: "Analytics", path: "/analytics" },
    { icon: Award, label: "Achievements", path: "/achievements" },
  ];

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="sidebar"
      style={{
        width: "280px",
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        borderRight: "var(--glass-border)",
        background: "var(--bg-sidebar)",
        backdropFilter: "blur(20px)",
        padding: "32px",
        display: "flex",
        flexDirection: "column",
        zIndex: 50,
        transition: "all 0.3s ease",
      }}
    >
      <div
        className="logo"
        style={{
          marginBottom: "48px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "12px",
            background: "var(--primary-gradient)",
          }}
        ></div>
        <h1
          style={{
            fontSize: "24px",
            background: "var(--text-primary)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundImage: "var(--primary-gradient)",
          }}
        >
          CAT Prep
        </h1>
      </div>

      <nav
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: "flex",
              alignItems: "center",
              gap: "16px",
              padding: "16px",
              borderRadius: "16px",
              color: isActive ? "#fff" : "var(--text-secondary)",
              background: isActive ? "var(--primary-gradient)" : "transparent",
              transition: "all 0.3s ease",
              textDecoration: "none",
              fontWeight: isActive ? 600 : 400,
            })}
          >
            <item.icon size={22} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div
        style={{
          marginTop: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        {/* <button
          onClick={toggleTheme}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "12px",
            borderRadius: "12px",
            background: "var(--bg-button)",
            border: "var(--glass-border)",
            color: "var(--text-primary)",
            cursor: "pointer",
            width: "100%",
            transition: "background 0.3s ease",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--bg-button-hover)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "var(--bg-button)")
          }
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
        </button> */}

        <div
          className="user-profile"
          style={{
            padding: "16px",
            borderRadius: "16px",
            background: "var(--bg-glass)",
            border: "var(--glass-border)",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              background: "linear-gradient(45deg, #f43f5e, #fb923c)",
            }}
          ></div>
          <div>
            <p
              style={{
                margin: 0,
                fontSize: "14px",
                fontWeight: 600,
                color: "var(--text-primary)",
              }}
            >
              Aspirant
            </p>
            <p
              style={{
                margin: 0,
                fontSize: "12px",
                color: "var(--text-secondary)",
              }}
            >
              Target: 99%ile
            </p>
          </div>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
