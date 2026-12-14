import 'react-native-url-polyfill/auto' // must load before any Appwrite code runs
import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Slot, Stack } from 'expo-router'
import { Colors } from '../constants/Colors'
import { StatusBar } from 'expo-status-bar'
import ThemedView from '../components/ThemedView'
import { UserProvider } from '../contexts/UserContext'

const RootLayout = () => {
    const colorScheme=useColorScheme()
    //console.log(colorScheme)
    const theme=Colors[colorScheme] ?? Colors.light
    
  return (
   
        <UserProvider>
            {/**Because this is the root layout applied to every page in the app.All those pages will be able to access the values provided by UserContext */}
            <StatusBar value="auto"/>
            
            <Stack screenOptions={{
                headerStyle:{backgroundColor:theme.navBackground},
                headerTintColor:theme.title
            }}> 
                {/* register each screen individually here */}
                <Stack.Screen name='(auth)' options={{headerShown:false}}/>  {/*match the folder name (auth) */}
                <Stack.Screen name='(dashboard)' options={{headerShown:false}}/> 
                <Stack.Screen name='index' options={{title:"Home"}}/>
                
            </Stack>
        </UserProvider>
      
  )
}

export default RootLayout

const styles = StyleSheet.create({})