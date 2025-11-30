import type {FC, PropsWithChildren} from "react";
import TanstackQueryProvider from "./TanstackQueryProvider.tsx";
import ThemeProvider from "./ThemeProvider.tsx";
import I18nProvider from "./I18nextProvider.tsx";

const Providers: FC<PropsWithChildren> = ({children}) => {
    return (
        <ThemeProvider>
            <I18nProvider>
                <TanstackQueryProvider>
                    {children}
                </TanstackQueryProvider>
            </I18nProvider>
        </ThemeProvider>
    );
};

export default Providers;