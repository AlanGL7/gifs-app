//import {  useState } from "react"
import { CustomHeader } from "./components/CustomHeader"
import { GifList } from "./components/GifList"
import { PreviousSearches } from "./components/PreviousSearches"
import { SearchBar } from "./components/SearchBar"
//import { mockGifs } from "./mock-data/gifs.mock"
//import { getGifsByQuery } from "./components/actions/get-gifs-by-query.action"
//import type { Gif } from "./components/interfaces/gif.interface"
import { useGifs } from "./components/hooks/useGifs"

export const GifsApp = () =>{

    const { gifsList, previousTerms, handleSearch, handleClick } = useGifs();


    

    return (
        <>

        <CustomHeader 
        title="Buscador de Gifs" 
        text="Descubre y comparte el gif perfecto"/>

        <SearchBar placeholder="Buscar gifs" onSearch={handleSearch}/>

        <PreviousSearches searches={previousTerms} onLabelClicked={handleClick}/>

        <GifList gifs={gifsList}/>

        </>
    )

}