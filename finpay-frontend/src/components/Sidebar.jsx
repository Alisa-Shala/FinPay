
import { LayoutDashboard, CreditCard, Store, Settings, Wallet } from "lucide-react";

const navigation = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Payments", icon: CreditCard, path: "/payments" },
    { name: "Merchants", icon: Store, path: "/merchants" },
];

export default function Sidebar({ activePage, setActivePage }) {
    return (
        <aside className="w-64 min-h-screen bg-[#101828] text-white flex flex-col p-5">
            <div className="flex items-center gap-3 mb-12">
                <div className="bg-blue-600 p-2 rounded-xl">
                    <Wallet size={23} />
                </div>
                <h1 className="text-2xl font-bold">FinPay</h1>
            </div>

            <p className="text-xs text-slate-400 uppercase mb-4">
                Main Menu
            </p>

            <nav className="space-y-2">
                {navigation.map((item) => {
                    const Icon = item.icon;
                    const active = activePage === item.path;

                    return (
                        <button
                            key={item.name}
                            onClick={() => setActivePage(item.path)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${active
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-300 hover:bg-slate-700"
                                }`}
                        >
                            <Icon size={19} />
                            {item.name}
                        </button>
                    );
                })}
            </nav>

            <div className="mt-auto">
                <button className="flex items-center gap-3 text-slate-300 px-4 py-3">
                    <Settings size={19} />
                    Settings
                </button>
                <p className="text-xs text-slate-500 mt-6 px-4">
                    FinPay Dashboard v1.0
                </p>
            </div>
        </aside>
    );
}
