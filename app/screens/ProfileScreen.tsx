import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useAuthStore } from "../store/useAuthStore";

const ProfileScreen = () => {
  const { currentUser, logout } = useAuthStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile Screen</Text>
      {currentUser ? (
        <>
          <TouchableOpacity style={styles.btn} onPress={logout}>
            <Text style={styles.btnText}>Logout</Text>
          </TouchableOpacity>
        </>
      ) : (
        <Text>No user logged in.</Text>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  info: { fontSize: 18, marginBottom: 20 },
  btn: {
    backgroundColor: "#f64f5a",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
export default ProfileScreen;
