import SettingsDropdown from "./dropdown/SettingsDropdown.tsx";
import {Link} from "react-router";
import {useTranslation} from "react-i18next";
// import { useTheme } from "../../providers/ThemeProvider.tsx";

const Header = () => {
    // const { theme } = useTheme();
    const {t} = useTranslation();

    const today = new Date();
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = [
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
    ];
    const dateString = `${days[today.getDay()]} ${today.getDate()} ${months[today.getMonth()]}`;
    return (
        <header className="theme-container fixed top-4 left-1/2 -translate-x-1/2 w-[95%] sm:w-[90%] px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between rounded-3xl transition z-50">

            <div className="font-medium hidden sm:block">
                {dateString}
            </div>

            <Link to={"/"}>
                <h1 className="text-lg sm:text-xl md:text-2xl font-bold cursor-pointer">
                    {t('header.title')}
                </h1>
            </Link>

            <div className="flex items-center gap-2 sm:gap-3">
                <Link to={'/favorites'}>
                    <button className="theme-button px-3 sm:px-4 py-1 rounded-full cursor-pointer text-sm sm:text-base font-medium transition-all">
                        {t('header.btn_favs')}
                    </button>
                </Link>
                <SettingsDropdown />
            </div>
        </header>
    );
};

export default Header;
