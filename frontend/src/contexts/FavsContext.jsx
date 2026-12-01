//import module
import { createContext, useState } from 'react';

//initialise context as an array to store favourited objects
export const FavsContext = createContext([]);

export const FavsProvider = ({ children }) => {
    const [allFavs, setAllFavs] = useState([]);

    return (
        <FavsContext.Provider value={{ allFavs, setAllFavs }}>
            {children}
        </FavsContext.Provider>
    );
};