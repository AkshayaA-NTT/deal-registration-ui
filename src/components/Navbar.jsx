import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  // Mock user (replace with real auth)
  const user = {
    first_name: "Akshaya",
    last_name: "A",
    email: "akshay@example.com",
  };

  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="w-full bg-white border-b border-gray-200 shadow-sm fixed top-0 z-20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LEFT: Logo + Title */}
        <Link to="/deal" className="flex items-center gap-4 hover:opacity-80 transition">
          <img
            src="/nttdata_logo.jpeg"
            alt="Company Logo"
            className="h-10 w-auto object-contain"
          />

          {/* Divider Line */}
          <div className="border-l-2 border-gray-300 h-8" />

          {/* App Name */}
          <span className="text-xl font-semibold text-gray-800 tracking-tight">
            Deal Assignment Portal
          </span>
        </Link>

        {/* RIGHT: User Avatar Menu */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 focus:outline-none"
          >
            <div className="h-8 w-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-medium">
              {user.first_name[0]}
            </div>

            <span className="hidden md:block text-sm font-medium text-gray-700">
              {user.first_name} {user.last_name}
            </span>

            <svg
              className={`w-4 h-4 transform transition ${
                open ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Dropdown Menu */}
          {open && (
            <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg border border-gray-200">
              <div className="px-4 py-3">
                <p className="text-sm text-gray-700 font-medium">
                  {user.first_name} {user.last_name}
                </p>
                <p className="text-xs text-gray-500 mt-1">{user.email}</p>
              </div>

              <div className="border-t border-gray-200"></div>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-gray-700"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
