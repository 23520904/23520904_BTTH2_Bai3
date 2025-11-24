import React from "react";
import { StyleSheet, Text, View } from "react-native";

const NotifyDetailsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Notify Details</Text>
    </View>
  );
};

export default NotifyDetailsScreen;
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 20, fontWeight: "bold" },
});
