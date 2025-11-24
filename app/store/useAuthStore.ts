import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

interface User {
  username: string;
  email: string;
  password: string;
}

interface AuthState {
  users: User[];
  currentUser: User | null;
  isAuthenticated: boolean;
  register: (user: User) => Promise<void>;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  loadUsers: () => Promise<void>;
  restoreAuthState: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  users: [],
  currentUser: null,
  isAuthenticated: false,
  register: async (newUser) => {
    try {
      const saved = await AsyncStorage.getItem("users");
      let users: User[] = saved ? JSON.parse(saved) : [];
      const exists = users.some((u) => u.email === newUser.email);

      if (exists) {
        throw new Error("Invalid Email!");
      }

      users.push(newUser);
      await AsyncStorage.setItem("users", JSON.stringify(users));
      set({ users });
    } catch (error) {
      console.error("Error saving user:", error);
      throw error;
    }
  },
  login: async (email: string, password: string) => {
    try {
      const saved = await AsyncStorage.getItem("users");
      const users: User[] = saved ? JSON.parse(saved) : [];
      const found = users.find(
        (u) => u.email === email && u.password === password
      );
      if (found) {
        set({ currentUser: found, isAuthenticated: true });
        await AsyncStorage.setItem("currentUser", JSON.stringify(found));
        return true;
      }
      return false;
    } catch (error) {
      console.error("Login error:", error);
      return false;
    }
  },
  logout: async () => {
    await AsyncStorage.removeItem("currentUser");
    set({ currentUser: null, isAuthenticated: false });
  },
  loadUsers: async () => {
    try {
      const saved = await AsyncStorage.getItem("user");
      if (saved) {
        const users: User[] = JSON.parse(saved);
        console.log(users);
        set({ users });
      }
    } catch (error) {
      console.error("Error loading users:", error);
    }
  },
  restoreAuthState: async () => {
    try {
      const savedUser = await AsyncStorage.getItem("currentUser");

      if (savedUser) {
        const user: User = JSON.parse(savedUser);
        set({ currentUser: user, isAuthenticated: true });
      } else {
        set({ currentUser: null, isAuthenticated: false });
      }
    } catch (error) {
      console.log("Error in restore auth state:", error);
    }
  },
}));
