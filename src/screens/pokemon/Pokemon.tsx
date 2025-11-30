import { useNavigate, useParams } from "react-router";
import { useOnePokemonQuery, usePokemonLocationQuery } from "../../hooks/pokemons/usePokemonQuery.ts";
import { useState } from "react";
import Header from "../../components/header/Header.tsx";
import { typeColors } from "../../helpers/getTypeColors.ts";
import { statsMapping } from "../../helpers/statMapping.ts";
import { useTranslation } from "react-i18next";
import FavoriteButton from "../../components/favorite-button/FavoriteButton.tsx";
import noPhoto from '../../assets/images/default.gif';

const Pokemon = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { data, isLoading, isError } = useOnePokemonQuery(id!);
    const { data: locationsData, isLoading: isLoadingLocations } = usePokemonLocationQuery(id!);
    const { t } = useTranslation();

    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    if (isLoading || isLoadingLocations) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (isError || !data) {
        return (
            <div className="flex flex-col justify-center items-center min-h-screen">
                <h2 className="text-xl font-bold mb-4">{t('pokemon.error_text_1')}</h2>
                <button className="theme-button px-4 py-2 rounded-lg" onClick={() => navigate(-1)}>
                    ← {t('pokemon.btn_back')}
                </button>
            </div>
        );
    }

    const images = [
        data.photo.back_default || noPhoto,
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/${id}.png`
    ];

    const abilities = data.abilities.map((a) => a.ability.name);
    const locations: string[] = Array.isArray(locationsData) && locationsData.length > 0 ? locationsData : ["None"];

    return (
        <>
            <Header />

            <div className="min-h-screen p-6 flex justify-center items-start relative mt-18">

                <div className="absolute inset-0 flex justify-center items-center opacity-10 pointer-events-none">
                    <div className="w-3/4 h-3/4 rounded-full border-8 border-gray-300"></div>
                </div>

                <button
                    className="fixed theme-button absolute top-26 left-6 px-4 py-2 z-20 rounded-full cursor-pointer text-sm sm:text-base font-medium transition-all"
                    onClick={() => navigate(-1)}
                >
                    ← {t('pokemon.btn_back')}
                </button>

                <div className="relative z-10 rounded-3xl shadow-xl p-8 w-full max-w-5xl flex flex-col md:flex-row gap-8">

                    <div className="flex-shrink-0 flex flex-col items-center md:justify-start">
                        <img
                            src={images[currentImageIndex]}
                            alt={data.name}
                            onError={(e) => { e.currentTarget.src = noPhoto; }}
                            className="w-72 h-72 object-contain transition-transform hover:scale-105 drop-shadow-lg"
                        />
                        <div className="flex gap-4 mt-2">
                            <button
                                onClick={() =>
                                    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
                                }
                                className="theme-button px-4 py-2 rounded-full cursor-pointer text-sm sm:text-base font-medium transition-all"
                            >
                                ←
                            </button>
                            <button
                                onClick={() =>
                                    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
                                }
                                className="theme-button px-4 py-2 rounded-full cursor-pointer text-sm sm:text-base font-medium transition-all"
                            >
                                →
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col gap-6">

                        <div className="flex">
                            <div>
                                <h1 className="text-4xl font-extrabold capitalize mb-2">{data.name}</h1>
                                <p className="text-gray-500 mb-4">ID: {data.id}</p>
                                <div className="flex flex-wrap gap-2">
                                    {data.types.map((t) => (
                                        <span key={t} className={` px-4 py-1 rounded-full font-semibold ${typeColors[t]}`}>
                      {t}
                    </span>
                                    ))}
                                </div>
                                <FavoriteButton id={id!} />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold mb-2">{t('pokemon.abilities')}</h2>
                            <div className="flex flex-wrap gap-2">
                                {abilities.map((ab) => (
                                    <span key={ab} className="theme-badge px-3 py-1 rounded-lg">
                    {ab}
                  </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold mb-2">{t('pokemon.locations')}</h2>
                            <div className="flex flex-wrap gap-2">
                                {locations.map((loc, idx) => (
                                    <span key={idx} className="theme-badge px-3 py-1 rounded-lg">
                    {loc}
                  </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold mb-2">{t('pokemon.stats')}</h2>
                            <div className="grid grid-cols-3 gap-3">
                                {statsMapping.map((stat) => {
                                    const StatIcon = stat.icon;
                                    const value = data.stats.find((s) => s.name === stat.name)?.value || 0;
                                    return (
                                        <div key={stat.name} className="theme-stat flex flex-col items-center p-2 rounded-lg">
                                            <StatIcon size={20} className="mb-1" />
                                            <span className="font-semibold">{value}</span>
                                            <span className="text-sm capitalize">{stat.label}</span>
                                            <div className="w-full h-2 bg-gray-200 rounded-full mt-2 overflow-hidden">
                                                <div className="theme-progress" style={{ '--progress': `${(value / 150) * 100}%` } as any}></div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            <div className="theme-badge p-2 text-center rounded-lg shadow">{t('pokemon.exp')}: {data.base_experience}</div>
                            <div className="theme-badge p-2 text-center rounded-lg shadow">{t('pokemon.height')}: {data.height / 10} m</div>
                            <div className="theme-badge p-2 text-center rounded-lg shadow">{t('pokemon.weight')}: {data.weight / 10} kg</div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
};

export default Pokemon;
