import { createContext, useEffect, useState } from "react";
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
    const [authChecked,setAuthChecked]=useState(false)
    //authChecked -> It is just a flag

    async function login(email,password){
        try {
            await account.createEmailPasswordSession(email,password) //this creates a session on the server
            const response=await account.get()        //grab that session object that is being registered by the above line.It contains all the user details like email,password ie user object
            //this get() method reachesto appwrite and asks for the currently active session if there is one.
            // If there is no active session then response will be null BUT if there is one then we get that user session object back -> then we can update the state inside the context to reflect that
            //When do we need to make this request for the initial user value -> it needs to be right away when the application loads -> Embed this logic inside useEffect hook -> fire once the component is rendered
            //REMEMBER becuase this UserProvider Component wraps the entire application inside the root layout-> it gets rendered right away when the app first loads
            setUser(response)
        } catch (error) {
            throw Error(error.message)
        }
    }

    async function register(email,password){
        try {
            await account.create(ID.unique(),email,password)   // to create new user account
            //but this doesnt log the users in automatically.We have to manually log the users in ourselves once the account is being created -> so call login fucntion
            await login(email,password)
        } catch (error) {
            throw Error(error.message)
        }
    }

    async function logout() {
        await account.deleteSession("current") //delete the current session which is active
        //update the user state 
        setUser(null)
    }

    async function getInitialUserValue() {
        try { //runs when there is no error
            const response=await account.get()
            setUser(response)
        } 
        catch (error) { //runs when there is an error
            setUser(null)
        }
        finally{ //run after try/catch block is executed
            setAuthChecked(true) //we have checked the initial user value
        }
    }

    //we will be using authChecked state -> to delay the rendering of certain things in the application until we get that true
    useEffect(()=>{
        getInitialUserValue()
    },[])

    //we need to return the UserContext that we made at the top of the page here 
    return(
        <UserContext.Provider value={{user,login,logout,register,authChecked}}>
            {children}
        </UserContext.Provider>
    )
}

