//step1 :crete Context
import { createContext } from "react";
//step 2: create this line
export const AppContext = createContext();
//step 3: create a a context provider component
const ContextProvider  =(props)=>{
    const phone ="+! 1234567890"
    return(
        //step4: wrap your app with context provider
        <AppContext.Provider value={phone}>
            {props.children}
        </AppContext.Provider>
    )
}
//step 5: export the context provider
export default ContextProvider;
