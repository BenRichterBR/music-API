//import module
import { createContext, useState } from 'react';

//initialise context as an array to store search objects
export const SearchContext = createContext([]);

export const SearchProvider = ({ children }) => {
    const [allSearch, setAllSearch] = useState([]);

    return (
        <SearchContext.Provider value={{ allSearch, setAllSearch }}>
            {children}
        </SearchContext.Provider>
    );
};