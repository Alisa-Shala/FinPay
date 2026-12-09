
import { Bell, Search } from "lucide-react";

export default function Topbar() {
    return (
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
            <div>
                <h2 className="text-xl font-bold text-slate-800">
                    Overview
                </h2>
                <p className="text-sm text-slate-500">
                    Welcome to your FinPay dashboard
                </p>
            </div>

            <div className="flex items-center gap-5">
                <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-xl">
                    <Search size={18} className="text-slate-400" />
                    <input
                        placeholder="Search..."
                        className="bg-transparent outline-none w-32 text-sm"
                    />
                </div>

                <Bell size={21} className="text-slate-500" />

                <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold">
                    FP
                </div>
            </div>
        </header>
    );
}
