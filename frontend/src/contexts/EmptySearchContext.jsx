//import module
import { createContext, useState } from 'react';

//initialise search being empty as false by default
export const EmptySearchContext = createContext(false);

export const EmptySearchProvider = ({ children }) => {
    const [isEmpty, setIsEmpty] = useState(false);

    return (
        <EmptySearchContext.Provider value={{ isEmpty, setIsEmpty }}>
            {children}
        </EmptySearchContext.Provider>
    );
};