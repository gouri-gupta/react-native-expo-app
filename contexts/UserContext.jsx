import { createContext, useState } from "react";
import { account } from "../lib/appwrite";
import { ID } from "react-native-appwrite"; //to generate unique user ID's for new accounts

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
        try {
            await account.createEmailPasswordSession(email,password) //this creates a session on the server
            const response=await account.get()        //grab that session object that is being registered by the above line.It contains all the user details like email,password ie user object
            setUser(response)
        } catch (error) {
            throw Error(error.message) // re-throw so the screen can show the error to the user
        }
    }

    async function register(email,password){
        try {
            await account.create(ID.unique(),email,password)   // to create new user account
            //but this doesnt log the users in automatically.We have to manually log the users in ourselves once the account is being created -> so call login fucntion
            await login(email,password)
        } catch (error) {
            throw Error(error.message) // re-throw so the screen can show the error to the user
        }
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

