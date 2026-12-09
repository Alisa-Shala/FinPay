
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Payments from "./pages/Payments";
import Merchants from "./pages/Merchants";

export default function App() {
  const [activePage, setActivePage] = useState("/");

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="flex-1 min-w-0">
        <Topbar />

        {activePage === "/" && <Dashboard />}
        {activePage === "/payments" && <Payments />}
        {activePage === "/merchants" && <Merchants />}
      </main>
    </div>
  );
}
