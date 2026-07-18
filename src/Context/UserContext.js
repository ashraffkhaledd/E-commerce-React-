import { createContext, useEffect, useState } from "react";



export let UserContext = createContext()


export default function UserContextProvider(props) {
    const [userToken, setUserToken] = useState(() => {
        return localStorage.getItem("userToken") || null;
    });

    useEffect(() => {
        if (userToken) {
            localStorage.setItem("userToken", userToken);
        } else {
            localStorage.removeItem("userToken");
        }
    }, [userToken]);

    return (
        <UserContext.Provider value={{ userToken, setUserToken }}>
            {props.children}
        </UserContext.Provider>
    );
}