import { Heart } from "lucide-react";
import {useFavoritesStore} from "../../store/useFavoritesStore.ts";

interface FavoriteButtonProps {
    id: string;
}

const FavoriteButton = ({ id }: FavoriteButtonProps) => {
    const { favorites, toggleFavorite } = useFavoritesStore();
    const isFavorited = favorites.includes(id);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        toggleFavorite(id);
    };

    return (
        <button
            onClick={handleClick}
            className="
                absolute top-4 right-4
                p-2 rounded-full
                theme-button
                z-10
            "
        >
            <Heart
                size={20}
                className={`transition-colors ${isFavorited ? "text-red-500" : "text-gray-700"}`}
                fill={isFavorited ? "red" : "none"}
            />
        </button>
    );
};

export default FavoriteButton;
