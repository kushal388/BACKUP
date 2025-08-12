import { createContext } from "react";

export const AppContext = createContext();

const ContextProvider = (props) => {
  
  const name="Sangamesh"
  const phone=9900890541;

  return <AppContext.Provider value={{name,phone}}>
    {props.children}
  </AppContext.Provider>;
};

export default ContextProvider