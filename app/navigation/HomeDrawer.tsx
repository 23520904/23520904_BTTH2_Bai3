import { Ionicons } from "@expo/vector-icons";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
import HelpsScreen from "../screens/HelpsScreen";
import NotificationScreen from "../screens/NotificationScreen";
import MainTabs from "./MainTabs";

const Drawer = createDrawerNavigator();
export default function HomeDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        drawerActiveTintColor: "#2e64e5",
        drawerInactiveTintColor: "#333",
      }}
    >
      <Drawer.Screen
        name="MainTabs"
        component={MainTabs}
        options={({ route }) => ({
          title: "Home",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
          headerShown: (() => {
            const routeName = getFocusedRouteNameFromRoute(route) ?? "Home";
            // Chỉ hiện header nếu tên route là 'Home', còn lại ẩn hết
            return routeName === "Home";
          })(),
        })}
      />
      <Drawer.Screen
        name="Notifications"
        component={NotificationScreen}
        options={{
          title: "Notifications",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="notifications-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Helps"
        component={HelpsScreen}
        options={{
          title: "Helps",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="help-circle-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}
