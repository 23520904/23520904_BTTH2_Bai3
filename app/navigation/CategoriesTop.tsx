import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import Category1 from "../screens/Category1";
import Category2 from "../screens/Category2";
import Category3 from "../screens/Category3";

const Tab = createMaterialTopTabNavigator();
export default function CategoriesTop() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Category1" component={Category1} />
      <Tab.Screen name="Category2" component={Category2} />
      <Tab.Screen name="Category3" component={Category3} />
    </Tab.Navigator>
  );
}
