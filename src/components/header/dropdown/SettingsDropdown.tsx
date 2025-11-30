import { useState } from "react";
import { Moon, Settings, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";
import {useTheme} from "../../../hooks/themes/useTheme.ts";

const SettingsDropdown = () => {
    const [open, setOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const { t, i18n } = useTranslation();

    const changeLanguage = () => {
        const newLang = i18n.language === "en" ? "uk" : "en";
        i18n.changeLanguage(newLang);
    };


    return (
        <div className="relative">
            {/* Кнопка налаштувань */}
            <button
                onClick={() => setOpen(!open)}
                className="theme-button p-1.5 sm:p-2 rounded-full relative cursor-pointer transition"
            >
                <Settings size={18} className="sm:w-5 sm:h-5" />

                {/* Іконка теми */}
                <div className="icon-badge icon-theme">
                    {theme === "light" ? (
                        <Sun size={12} className="text-yellow-500" />
                    ) : (
                        <Moon size={12} className="text-blue-400" />
                    )}
                </div>

                {/* Іконка мови */}
                <div className={`icon-badge icon-lang lang-${i18n.language}`}>
                    {i18n.language}
                </div>
            </button>

            {/* Dropdown */}
            {open && (
                <div className="theme-dropdown">
                    {/* Theme switch */}
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{t("setting_drop.theams")}</span>
                        <label className="theme-switch relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" checked={theme==='dark'} onChange={toggleTheme}/>
                            <div className="theme-switch-bg"></div>
                            <div className="theme-switch-thumb"></div>
                        </label>
                    </div>

                    {/* Language switch */}
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{t("setting_drop.lang")}</span>
                        <label className={`lang-switch relative inline-flex items-center cursor-pointer lang-${i18n.language}`}>
                            <input type="checkbox" className="sr-only peer" checked={i18n.language==='en'} onChange={changeLanguage}/>
                            <div className="lang-switch-bg"></div>
                            <div className="lang-switch-thumb"></div>
                        </label>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SettingsDropdown;
