// app.jsx
import { NavLink, Route, Routes } from "react-router-dom";
import Search from "./pages/Search";
import Career from "./pages/career";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/search", label: "Debounce Search" },
  { to: "/career", label: "Career" },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-100 font-sans">
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#070941]/95 px-6 py-4 shadow-xl shadow-[#070941]/20 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <NavLink to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#A43B2C] text-lg font-black text-white shadow-lg shadow-[#A43B2C]/30">
              F
            </span>
            <div>
              <p className="text-base font-bold leading-none text-white">
                Fluid Transit
              </p>
              <p className="mt-1 text-xs font-medium text-white/55">
                Frontend Lab
              </p>
            </div>
          </NavLink>

          <div className="flex max-w-full items-center gap-2 overflow-x-auto rounded-full border border-white/10 bg-white/10 p-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "bg-white text-[#070941] shadow-md"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      <main className="w-full mx-auto">
        <Routes>
          {/* <Route path="/" element={<SimpleForm />} /> */}
          <Route path="/search" element={<Search />} />
          <Route path="/career" element={<Career />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
