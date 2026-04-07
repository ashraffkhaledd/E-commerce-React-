import { createContext } from "react";

export let CounterContext = createContext()

export default function CounterContextProvider(props) {

    let x = 10
    let y = 20
    return <CounterContext.Provider value={{ x, y }}>
        {props.children}
    </CounterContext.Provider>

}