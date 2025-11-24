// import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const HelpsScreen = () => {
//   const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Helps Screen</Text>
    </View>
  );
};

export default HelpsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 20, fontWeight: "bold" },
});
