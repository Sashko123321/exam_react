import i18n from 'i18next';
import enTrans from './../locales/en/translations.json';
import ukTrans from './../locales/uk/translations.json';
import { initReactI18next } from 'react-i18next';


const savedLang = localStorage.getItem("language") || "uk";

const resources = {
    en: {
        translation: enTrans
    },
    uk: {
        translation: ukTrans
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: savedLang,
        fallbackLng: "uk",
        interpolation: { escapeValue: false },
        ns: ['translation'],
        defaultNS: 'translation'
    });

// 2. Зберігаємо мову при кожній зміні
i18n.on('languageChanged', (lang) => {
    localStorage.setItem("language", lang);
});

export default i18n;
