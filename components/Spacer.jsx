import { View } from 'react-native'

//if some component needs a space above it or below it Then we can use this spacer component

const Spacer = ({ width = "100%", height = 40 }) => {
  return (
    <View style={{ width, height }} />
  )
}

export default Spacer