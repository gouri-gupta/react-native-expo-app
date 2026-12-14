import { Stack } from "expo-router"
import { StatusBar } from "react-native"
import { useUser } from "../../hooks/useUser"

export default function AuthLayout() {

  const {user}=useUser()
  console.log(user)

  return (
    <>
      <StatusBar style="auto" />
      <Stack 
        screenOptions={{ headerShown: false, animation: "none" }}  //This applies to every individual file ie pages for that layout
      />
    </>
  )
}

//Because this (auth) folder is inside the app folder -> the _layout of app folder treats (auth) folder like a screen in itself or a path to a screen
