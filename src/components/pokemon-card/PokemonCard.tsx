import { useOnePokemonQuery } from "../../hooks/pokemons/usePokemonQuery.ts";
import FavoriteButton from "../favorite-button/FavoriteButton.tsx";
import { useNavigate } from "react-router";
import { typeColors } from "../../helpers/getTypeColors.ts";
import { statsMapping } from "../../helpers/statMapping.ts";
import noPhoto from '../../assets/images/default.gif'
interface Props {
    id: string;
}

const PokemonCard = ({ id }: Props) => {
    const { data, isLoading } = useOnePokemonQuery(id);
    const navigate = useNavigate();

    if (isLoading || !data) {
        return (
            <div
                className="h-[420px] w-full rounded-2xl animate-pulse"
                style={{
                    backgroundColor: "var(--bg-color)",
                }}
            />
        );
    }

    const handleCardClick = () => {
        navigate(`/pokemon/${id}`);
    };
    const imageUrl = data.photo.back_default || noPhoto;
    return (
        <div
            onClick={handleCardClick}
            className="group relative w-full h-[420px] rounded-2xl cursor-pointer overflow-hidden flex flex-col transition-transform duration-300 theme-card"
        >
            <FavoriteButton id={id} />

            {/* Pokemon Image */}
            <div className="flex justify-center mt-6">
                <img
                    src={imageUrl}
                    alt={data.name}
                    className="w-36 h-36 object-contain transition-transform duration-300 group-hover:scale-110"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = noPhoto; }}
                />
            </div>

            {/* Name and ID */}
            <div className="flex justify-between items-center px-5 mt-3">
                <h2 className="text-2xl font-semibold capitalize theme-text">{data.name}</h2>
                <span className="theme-text opacity-70">#{data.id}</span>
            </div>

            {/* Types */}
            <div className="flex gap-2 mt-2 px-5">
                {data.types.map((t) => (
                    <span key={t} className={`px-3 py-1 rounded-full text-sm font-medium ${typeColors[t]}`}>
                        {t}
                    </span>
                ))}
            </div>

            <div className="grid grid-cols-3 gap-2 mt-auto mb-5 px-5">
                {statsMapping.map((stat) => {
                    const StatIcon = stat.icon;
                    const value = data.stats.find((s) => s.name === stat.name)?.value;
                    return (
                        <div key={stat.name} className="theme-stat">
                            <StatIcon size={18} className="theme-text" />
                            <span className="font-medium text-sm theme-text">{value}</span>
                            <span className="text-xs opacity-60 theme-text">{stat.label}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default PokemonCard;
