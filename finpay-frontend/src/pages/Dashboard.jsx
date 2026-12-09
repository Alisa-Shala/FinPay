
import { useEffect, useState } from "react";
import {
    CreditCard,
    CheckCircle,
    Clock,
    Store,
    ArrowUpRight,
} from "lucide-react";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { getPayments, getMerchants } from "../services/api";
import StatCard from "../components/StatCard";

export default function Dashboard() {
    const [payments, setPayments] = useState([]);
    const [merchants, setMerchants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadDashboard() {
            try {
                const [paymentResponse, merchantResponse] = await Promise.all([
                    getPayments(),
                    getMerchants(),
                ]);

                setPayments(
                    Array.isArray(paymentResponse.data)
                        ? paymentResponse.data
                        : paymentResponse.data?.$values || []
                );

                setMerchants(
                    Array.isArray(merchantResponse.data)
                        ? merchantResponse.data
                        : merchantResponse.data?.$values || []
                );
            } catch (err) {
                setError(
                    "Could not load dashboard data. Check that the FinPay API is running."
                );
            } finally {
                setLoading(false);
            }
        }

        loadDashboard();
    }, []);

    const getStatus = (payment) =>
        String(payment.status || "").toLowerCase();

    const successful = payments.filter((p) =>
        ["success", "succeeded", "completed", "paid"].includes(getStatus(p))
    );

    const pending = payments.filter((p) =>
        ["pending", "processing"].includes(getStatus(p))
    );

    const chartData = [
        { name: "Successful", value: successful.length },
        { name: "Pending", value: pending.length },
        {
            name: "Other",
            value: payments.length - successful.length - pending.length,
        },
    ].filter((item) => item.value > 0);

    const chartColors = ["#2563eb", "#f59e0b", "#94a3b8"];

    if (loading) {
        return (
            <div className="p-8 text-slate-500">
                Loading dashboard...
            </div>
        );
    }

    return (
        <div className="p-8 space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">
                    Dashboard Overview
                </h1>
                <p className="text-slate-500 mt-1">
                    Monitor your payments and merchants.
                </p>
            </div>

            {error && (
                <div className="bg-red-50 text-red-700 p-4 rounded-xl">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                <StatCard
                    title="Total Payments"
                    value={payments.length}
                    icon={CreditCard}
                    color="bg-blue-100 text-blue-600"
                />
                <StatCard
                    title="Successful Payments"
                    value={successful.length}
                    icon={CheckCircle}
                    color="bg-green-100 text-green-600"
                />
                <StatCard
                    title="Pending Payments"
                    value={pending.length}
                    icon={Clock}
                    color="bg-amber-100 text-amber-600"
                />
                <StatCard
                    title="Total Merchants"
                    value={merchants.length}
                    icon={Store}
                    color="bg-purple-100 text-purple-600"
                />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl p-6">
                    <h2 className="font-bold text-lg text-slate-800">
                        Recent Payments
                    </h2>
                    <p className="text-sm text-slate-500 mb-6">
                        Latest transactions recorded in FinPay
                    </p>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-slate-500 border-b">
                                <tr>
                                    <th className="py-3">Reference</th>
                                    <th className="py-3">Amount</th>
                                    <th className="py-3">Currency</th>
                                    <th className="py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {payments.slice(0, 5).map((payment) => (
                                    <tr key={payment.id} className="border-b last:border-0">
                                        <td className="py-4 font-medium text-slate-700">
                                            {payment.reference || payment.id}
                                        </td>
                                        <td className="py-4">
                                            {payment.amount}
                                        </td>
                                        <td className="py-4">
                                            {payment.currency}
                                        </td>
                                        <td className="py-4">
                                            <span className="px-3 py-1 rounded-full text-xs bg-slate-100 text-slate-700">
                                                {payment.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {payments.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="py-8 text-center text-slate-400">
                                            No payments found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-6">
                    <h2 className="font-bold text-lg text-slate-800">
                        Payment Status
                    </h2>
                    <p className="text-sm text-slate-500">
                        Distribution of transactions
                    </p>

                    {chartData.length > 0 ? (
                        <>
                            <div className="h-56 mt-4">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={chartData}
                                            dataKey="value"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={55}
                                            outerRadius={85}
                                            paddingAngle={4}
                                        >
                                            {chartData.map((entry, index) => (
                                                <Cell
                                                    key={entry.name}
                                                    fill={chartColors[index]}
                                                />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="space-y-3">
                                {chartData.map((item, index) => (
                                    <div key={item.name} className="flex justify-between text-sm">
                                        <span className="flex items-center gap-2 text-slate-600">
                                            <span
                                                className="w-3 h-3 rounded-full"
                                                style={{ backgroundColor: chartColors[index] }}
                                            />
                                            {item.name}
                                        </span>
                                        <strong>{item.value}</strong>
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        <p className="text-slate-400 text-sm mt-10 text-center">
                            No payment data available.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
