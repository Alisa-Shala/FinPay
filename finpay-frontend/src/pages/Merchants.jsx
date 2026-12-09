
import { useEffect, useState } from "react";
import { getMerchants } from "../services/api";

export default function Merchants() {
    const [merchants, setMerchants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getMerchants()
            .then((response) => {
                const data = response.data;
                setMerchants(Array.isArray(data) ? data : data?.$values || []);
            })
            .catch(() => setError("Could not load merchants."))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold text-slate-800">Merchants</h1>
            <p className="text-slate-500 mt-1 mb-8">
                View and monitor registered businesses.
            </p>

            <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <h2 className="font-bold text-lg mb-6">All Merchants</h2>

                {loading ? (
                    <p className="text-slate-500">Loading...</p>
                ) : error ? (
                    <p className="text-red-600">{error}</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-slate-500 border-b">
                                <tr>
                                    <th className="py-4">Business Name</th>
                                    <th>Email</th>
                                    <th>Verification</th>
                                    <th>Account Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {merchants.map((merchant) => (
                                    <tr key={merchant.id} className="border-b last:border-0">
                                        <td className="py-4 font-medium">
                                            {merchant.name}
                                        </td>
                                        <td>{merchant.email}</td>
                                        <td>
                                            {merchant.isVerified ? "Verified" : "Unverified"}
                                        </td>
                                        <td>
                                            <span className={`px-3 py-1 rounded-full text-xs ${merchant.isActive
                                                    ? "bg-green-50 text-green-700"
                                                    : "bg-red-50 text-red-700"
                                                }`}>
                                                {merchant.isActive ? "Active" : "Inactive"}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {merchants.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="py-8 text-center text-slate-400">
                                            No merchants found.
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
