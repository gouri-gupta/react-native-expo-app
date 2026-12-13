import { createContext, useState } from "react";

export const UserContext=createContext()

//Make a provider component -> 1. Allow us ot create ,track and update state for the context like the user state 
// we will update the user state by using functions for eg to log the users in
// 2. It allows us to pass those values (ie states and functions) into the Context provider which ultimately wraps the rest of the application component tree

//making custom provider component


export function UserProvider({children}){
    //children prop - represent the child component the UserProvider component will eventually wrap

    //making some user state and fucntions which will mutate the state 
    const [user,setUser]=useState(null)

    async function login(email,password){

    }

    async function register(email,password){

    }

    async function logout() {
        
    }

    //we need to return the UserContext that we made at the top of the page here 
    return(
        <UserContext.Provider value={{user,login,logout,register}}>
            {children}
        </UserContext.Provider>
    )
}

