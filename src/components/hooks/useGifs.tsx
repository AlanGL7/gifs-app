import { useRef, useState } from "react"
import { getGifsByQuery } from "../actions/get-gifs-by-query.action"
import type { Gif } from "../interfaces/gif.interface"

//const gifsCache: Record<string, Gif[]> = {}

export const useGifs = () => {
  
    const [previousTerms, setPreviousTerms] = useState<string[]>([])
    const [gifsList, setGifsList] = useState<Gif[]>([])

    const gifsCache = useRef<Record<string, Gif[]>>({});


    const handleClick = (term:string) =>{

        if( gifsCache.current[term]){
            setGifsList(gifsCache.current[term])
            return
        }

    }

    const handleSearch = async (query:string = '') =>{
        query = query.trim().toLowerCase();

        if(query.length === 0) return
        
        if(previousTerms.includes(query)) return;
        
        setPreviousTerms([query,...previousTerms].splice(0,8))
        
        const gifs = await getGifsByQuery(query);
        setGifsList(gifs)

        gifsCache.current[query] = gifs;

        //console.log({gifs})
    }

  
    return {

        //Values
        gifsList,
        previousTerms,
        //Methods
        handleSearch,
        handleClick

    }
  
}
