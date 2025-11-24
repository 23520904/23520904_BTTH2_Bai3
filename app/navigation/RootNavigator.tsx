import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import HomeDetailsScreen from "../screens/HomeDetailsScreen";
import { useAuthStore } from "../store/useAuthStore";
import AuthStack from "./AuthStack";
import HomeDrawer from "./HomeDrawer";
import NotifyDetailsScreen from "../screens/NotifyDetailsScreen";
const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  const { isAuthenticated, loadUsers, restoreAuthState } = useAuthStore();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const init = async () => {
      await loadUsers();
      await restoreAuthState();
      setLoading(false);
    };
    init();
  }, [loadUsers, restoreAuthState]);
  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }
  return (
    <Stack.Navigator>
      {isAuthenticated ? (
        <>
          <Stack.Screen
            name="Main"
            component={HomeDrawer}
            options={{ headerShown: false }}
          />
          <Stack.Screen name="Home Details" component={HomeDetailsScreen} />
          <Stack.Screen name="Notify Details" component={NotifyDetailsScreen} />
        </>
      ) : (
        <Stack.Screen
          name="Auth"
          component={AuthStack}
          options={{ headerShown: false }}
        />
      )}
    </Stack.Navigator>
  );
};
const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
export default RootNavigator;
