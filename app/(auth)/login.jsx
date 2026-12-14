import { StyleSheet, Keyboard,Text,TouchableWithoutFeedback } from 'react-native'
import React, { useState } from 'react'
import { Link } from 'expo-router'
import { Colors } from '../../constants/Colors'
import { useUser } from '../../hooks/useUser'

//themed components
import ThemedView from '../../components/ThemedView'
import Spacer from '../../components/Spacer'
import ThemedText from '../../components/ThemedText'
import ThemedButton from '../../components/ThemedButton'
import ThemedTextInput from '../../components/ThemedTextInput'



const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const {user,login}=useUser()

  const handleSubmit =async () => {
    try {
      await login(email,password)
      //console.log("Current user is",user)
    } catch (error) {
      
    }
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      {/* If we click anywhere else on the screen -> it is going to dismiss the keyboard */}
      <ThemedView style={styles.container}>
        <Spacer />
        <ThemedText title={true} style={styles.title}>
          Login to your Account
        </ThemedText>

        <ThemedTextInput placeholder='Email'
          style={{ width: "80%", marginBottom: 20 }}
          keyboardType="email-address"
          onChangeText={setEmail}
          value={email}  //onChangeText and value -> 2 way data binding => If I update this email state from elsewhere like inside the handleSubmit function - whatever I update it to is going to be reflected inside this TextInput [eg. if I want to reset the form]
        />

        <ThemedTextInput placeholder='Password'
          style={{ width: "80%", marginBottom: 20 }}
          onChangeText={setPassword}
          value={password}
          secureTextEntry
        />

        <ThemedButton onPress={handleSubmit}>
          <Text style={{ color: '#f2f2f2' }}>Login</Text>
        </ThemedButton>

        <Spacer height={100} />

        <Link href='/register'>
          <ThemedText style={{ textAlign: 'center' }}>
            Register instead
          </ThemedText>
        </Link>
      </ThemedView>
    </TouchableWithoutFeedback>

  )
}

export default Login

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: 'center'
  },
  title: {
    textAlign: "center",
    fontSize: 18,
    marginBottom: 30
  },
  btn: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 5,
  },
  pressed: {
    opacity: 0.8
  }
})