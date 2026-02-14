import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { setAuthToken } from "../lib/api";

const navItems = [
  { to: "/", label: "Dashboard" },
  { to: "/company-profile", label: "Company Profile" },
  { to: "/catalog-setup", label: "Catalog Setup" },
  { to: "/products", label: "Products" },
  { to: "/inventory", label: "Inventory" },
];

export default function AppShell() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("erp_auth_user") || "{}");

  function logout() {
    setAuthToken("");
    localStorage.removeItem("erp_auth_user");
    navigate("/login");
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-lg font-bold tracking-wide text-white">
            Exporter ERP
          </Link>
          <div className="flex items-center gap-3">
            <div className="hidden rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300 md:block">
              Phase 1 - Master Data
            </div>
            {storedUser?.email && <span className="hidden text-xs text-slate-300 md:block">{storedUser.email}</span>}
            <button type="button" className="btn-muted" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-6 lg:grid-cols-[250px_1fr]">
        <aside className="card h-fit">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Navigation</p>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `block rounded-xl px-3 py-2.5 text-sm ${
                    isActive
                      ? "bg-gradient-to-r from-brand-600/30 to-cyan-500/30 font-semibold text-cyan-200"
                      : "text-slate-300 hover:bg-slate-800/60"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-8 rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs text-slate-400">
            Inventory, Proforma, Finance, HR and reports will be enabled module by module.
          </div>
        </aside>

        <main className="space-y-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
