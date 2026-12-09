
import { useEffect, useState } from "react";
import { getPayments } from "../services/api";

export default function Payments() {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getPayments()
            .then((response) => {
                const data = response.data;
                setPayments(Array.isArray(data) ? data : data?.$values || []);
            })
            .catch(() => setError("Could not load payments."))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold text-slate-800">Payments</h1>
            <p className="text-slate-500 mt-1 mb-8">
                Manage and monitor all transactions.
            </p>

            <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="font-bold text-lg">All Transactions</h2>
                    <span className="text-sm text-slate-500">
                        {payments.length} payments
                    </span>
                </div>

                {loading ? (
                    <p className="text-slate-500">Loading...</p>
                ) : error ? (
                    <p className="text-red-600">{error}</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-slate-500 border-b">
                                <tr>
                                    <th className="py-4">Reference</th>
                                    <th>Amount</th>
                                    <th>Currency</th>
                                    <th>Status</th>
                                    <th>Created At</th>
                                </tr>
                            </thead>
                            <tbody>
                                {payments.map((p) => (
                                    <tr key={p.id} className="border-b last:border-0">
                                        <td className="py-4 font-medium">{p.reference || p.id}</td>
                                        <td>{p.amount}</td>
                                        <td>{p.currency}</td>
                                        <td>
                                            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs">
                                                {p.status}
                                            </span>
                                        </td>
                                        <td>
                                            {p.createdAt
                                                ? new Date(p.createdAt).toLocaleDateString()
                                                : "—"}
                                        </td>
                                    </tr>
                                ))}
                                {payments.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="py-8 text-center text-slate-400">
                                            No transactions found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
