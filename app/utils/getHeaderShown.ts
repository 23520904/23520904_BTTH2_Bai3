import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
export default function getHeaderShown(route: any): boolean {
  // Lấy tên của Tab đang active hiện tại
  // Nếu chưa có (lần đầu render), mặc định nó là 'HomeTab' (tên tab đầu tiên của bạn)
  const routeName = getFocusedRouteNameFromRoute(route) ?? "Home";

  switch (routeName) {
    case "Home":
      return true; // Ở Home thì Hiện Header của Drawer
    case "Categories":
    case "Favourites":
    case "Profile":
      return false; // Các tab khác thì Ẩn
    default:
      return true;
  }
}
