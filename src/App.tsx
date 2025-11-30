import {Routes,type RouteObject, Route} from "react-router";
import {RouteEnum} from "./config/RouteEnum.ts";
import Main from "./screens/main/Main.tsx";
import Pokemon from "./screens/pokemon/Pokemon.tsx";
import Providers from "./providers/Providers.tsx";
import NotFound from "./screens/not-found/NotFound.tsx";
import PokemonsList from "./screens/pokemons-list/PokemonsList.tsx";
import Favorites from "./screens/favorites/Favorites.tsx";



function App() {
    const routes: Array<RouteObject> = [
        {path:RouteEnum.MAIN, element: <Main/>},
        {path:RouteEnum.POKEMON, element: <Pokemon/>},
        {path:RouteEnum.POKEMONS, element: <PokemonsList/>},
        {path:RouteEnum.FAVORITES, element: <Favorites/>},
        {path:'*', element: <NotFound/>},
    ]
  return (
    <Providers>
        <Routes>
            {routes.map((route, index) => (
                <Route key={index} path={route.path} element={route.element}/>
            ))}
        </Routes>
    </Providers>
  )
}

export default App
