import {useContext} from "react";
import {ThemeContext} from "../../providers/ThemeContext.ts";

export const useTheme = () => {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error("useTheme error");
    return ctx;
};
