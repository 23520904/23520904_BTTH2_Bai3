import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Category3 = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Category3</Text>
    </View>
  )
}

export default Category3

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 20, fontWeight: "bold" },
});