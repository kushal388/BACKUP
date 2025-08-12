import { createContext, useContext } from "react";


// first way were done in 08minicontext/context.usercontext
// another way
// (like and default we can give variale , method)

export const ThemeContext = createContext({
    themeMode : "light",
    darkTheme: () => {},
    lightTheme : () => {}

})

//providing the context => letting other components know that context exits
export const ThemeProvider = ThemeContext.Provider;


// like we did in previosu fole profile and login jsx caling useContext hook
export default function useTheme(){
    return useContext(ThemeContext)
}


