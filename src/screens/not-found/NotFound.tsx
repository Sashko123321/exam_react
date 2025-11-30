import { Link } from "react-router";

const NotFound = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 relative overflow-hidden p-6">

            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-500/20 blur-[150px] rounded-full" />
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/20 blur-[130px] rounded-full" />
            </div>

            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-10 w-full max-w-3xl flex flex-col md:flex-row gap-8 text-white relative z-10">

                <div className="flex-shrink-0 flex justify-center md:justify-start">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 300 300"
                        className="w-48 h-48 md:w-64 md:h-64 drop-shadow-[0_0_30px_rgba(255,255,255,0.4)]"
                    >
                        <circle cx="150" cy="150" r="120" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" strokeWidth="6" />
                        <text
                            x="50%"
                            y="50%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fontSize="80"
                            fill="rgba(255,255,255,0.9)"
                            style={{ fontWeight: 700 }}
                        >
                            404
                        </text>
                    </svg>
                </div>

                <div className="flex-1 flex flex-col justify-between">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow">
                            Сторінку не знайдено
                        </h1>
                        <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6">
                            Здається, ви зайшли в темну область інтернету. Ця сторінка більше не існує або була переміщена.
                        </p>

                        <div className="flex gap-4">
                            <Link
                                to="/"
                                className="px-5 py-3 rounded-xl bg-blue-600/80 hover:bg-blue-600 transition shadow-lg border border-blue-400/30 font-medium"
                            >
                                На головну
                            </Link>
                        </div>
                    </div>

                    <p className="text-gray-400 text-sm mt-6">
                        Код помилки: <span className="font-mono text-white">404</span>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default NotFound;
