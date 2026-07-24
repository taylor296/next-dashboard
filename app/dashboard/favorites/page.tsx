import { FavoritePokemons, PokemonGrid, PokemonsResponse, SimplePokemon } from "@/pokemons";
import { cacheLife, cacheTag, revalidateTag } from "next/cache";
import { IoHeartOutline } from "react-icons/io5";


export const metadata = {
    title: '151 pokemons',
    description: '151 pokemons',
};

const getPokemons = async (limit = 20, offset = 0): Promise<SimplePokemon[]> => {
    const data: PokemonsResponse = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`)
        .then(res => res.json());

    const pokemons = data.results.map(pokemon => ({
        id: pokemon.url.split('/').at(-2)!,
        name: pokemon.name,
    }));;

    // throw new Error('hola');

    return pokemons;
}

export default async function PokemonsPage() {
    // 'use cache'

    // cacheTag('pokemons')
    // cacheLife({
    //     stale: 10,
    //     revalidate: 60,
    // })

    // revalidateTag('pokemons', 'max')

    const pokemons = await getPokemons(151, 0);

    return (
        <div className="flex flex-col">
            <span className="text-5xl my-2">Pokemons favoritos <small className="text-blue-500">Global state</small></span>

            {/* <PokemonGrid
                pokemons={[]}
            /> */}

            <FavoritePokemons />
        </div>
    );
}