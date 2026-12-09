
export default function StatCard({ title, value, icon: Icon, color }) {
    return (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center">
                <p className="text-sm text-slate-500">{title}</p>
                <div className={`p-3 rounded-xl ${color}`}>
                    <Icon size={21} />
                </div>
            </div>

            <h3 className="text-3xl font-bold mt-5 text-slate-800">
                {value}
            </h3>
        </div>
    );
}
