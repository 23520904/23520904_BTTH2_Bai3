import React from "react";
import { StyleSheet, Text, View } from "react-native";

const HomeDetailsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home Details</Text>
    </View>
  );
};

export default HomeDetailsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 20, fontWeight: "bold" },
});
