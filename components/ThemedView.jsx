import {  View, useColorScheme } from 'react-native'
import { Colors } from '../constants/Colors'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'

const ThemedView = ({style, safe=false,...props}) => {
    //style props -> for adding additional styles to this component if the developer wants
    //props -> gather any additional props that we want to pass into the component ->This means any additional props forwarded to the ThemedView component when we use it will be forwarded to the <View> component (of Themed View component) and added right here
  //safe prop -> true when we want to use SafeAreaView

    const colorScheme=useColorScheme()
    //console.log(colorScheme)
    //console.log(Colors)
    const theme=Colors[colorScheme] ?? Colors.light //if for some reason we are not able to access the device scheme ie colorScheme returns NULL -> to avoid fallback we are using nullish coalescing operator for light theme as the defaut theme
    //console.log(theme)

  if(!safe)return (
    <View 
        style={[{backgroundColor:theme.background},style]}
        {...props}
    />
  )

  const insets=useSafeAreaInsets() //figures out the space needed around the edge to bring the content into a safe area on the screen.It returns that space as properties called top,bottom,left and right on this insets variable
  
  return (
    <View 
        style={[{backgroundColor:theme.background,
          paddingTop:insets.top,
          paddingBottom:insets.bottom
        },style]}
        {...props}
    />
  )
}

export default ThemedView

//In react terms the nested content is typically called children. Children are automatically added to the props object passed into any component -> destructuring the children props up here
//But when we have a sinlge component like this There is an easier way -> delete the closing tag component AND make it a self closing tag -> When we do this React automatically renders the children in the same way ie we dont have to manually output them and we dont have to bring the children prop also

//SafeAreaView from "react-native" is deprecated