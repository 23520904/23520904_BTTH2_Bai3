import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';


const Category1 = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Category1</Text>
    </View>
  )
}

export default Category1

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 20, fontWeight: "bold" },
});