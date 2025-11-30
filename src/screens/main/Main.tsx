import Header from "../../components/header/Header";
import { Link } from "react-router";
import {useTranslation} from "react-i18next";
import {useTheme} from "../../hooks/themes/useTheme.ts";

const Main = () => {
    const { theme } = useTheme();
    const {t} = useTranslation();
    return (
        <div className="w-screen h-screen relative flex flex-col theme-bg">
            <Header />

            <div className="flex w-full h-full pt-24 flex-col lg:flex-row">

                <div className="w-full lg:w-1/2 h-full flex flex-col justify-center px-6 sm:px-10 lg:px-20 gap-6 sm:gap-8 relative text-center lg:text-left items-center lg:items-start">

                    <div className={`theme-gradient ${theme === "dark" ? "dark" : "light"}`} />

                    <div className="relative flex flex-col gap-5 sm:gap-6 max-w-xl">

                        <span className="theme-badge mx-auto lg:mx-0">
                            {t('main.badge')}
                        </span>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight theme-text">
                            {t('main.title_1')}
                            <br className="hidden sm:block" />
                            {t('main.title_2')}
                        </h1>

                        <p className="text-base sm:text-lg lg:text-xl max-w-md mx-auto lg:mx-0 leading-relaxed theme-text-opacity">
                            {t('main.text')}
                        </p>

                        <div className="flex gap-4 mt-2 flex-col sm:flex-row justify-center lg:justify-start">

                            <Link to="/pokemons">
                                <button className="theme-button px-7 py-3 rounded-full text-base sm:text-lg font-semibold cursor-pointer">
                                    {t('main.btn_poke')}
                                </button>
                            </Link>

                            <Link to="/favorites">
                                <button className="theme-button px-7 py-3 rounded-full text-base sm:text-lg font-semibold cursor-pointer">
                                    {t('main.btn_favs')}
                                </button>
                            </Link>

                        </div>
                    </div>
                </div>

                <div className="w-full lg:w-1/2 h-[40vh] sm:h-[50vh] lg:h-full flex items-end justify-center mt-10 lg:mt-0">
                    <img
                        src="https://clipart.info/images/ccovers/1528080672pikachu-3d-pokemon-png.png"
                        alt="Side Visual"
                        className="h-[60%] sm:h-[75%] lg:h-[90%] object-contain drop-shadow-2xl"
                    />
                </div>

            </div>
        </div>
    );
};

export default Main;
