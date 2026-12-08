import { NavLink, Route, Routes } from "react-router";
import { TaxYearPicker } from "./components/TaxYearPicker";
import { Dashboard } from "./pages/Dashboard";
import { Properties } from "./pages/Properties";
import { Transactions } from "./pages/Transactions";

const link = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md text-sm font-medium ${isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-200"}`;

export const App = ({ onSignOut }: { onSignOut?: () => void }) => (
  <div className="min-h-screen">
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-4 p-4">
        <span className="text-lg font-semibold">Landlord Dashboard</span>
        <nav className="flex gap-1">
          <NavLink to="/" end className={link}>Dashboard</NavLink>
          <NavLink to="/properties" className={link}>Properties</NavLink>
          <NavLink to="/transactions" className={link}>Income and expenses</NavLink>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <TaxYearPicker />
          {onSignOut && (
            <button onClick={onSignOut} className="text-sm text-slate-600 hover:underline">
              Sign out
            </button>
          )}
        </div>
      </div>
    </header>
    <main className="mx-auto max-w-6xl p-4">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/transactions" element={<Transactions />} />
      </Routes>
    </main>
  </div>
);
