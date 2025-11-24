import { useNavigation } from "@react-navigation/native";
import { Formik } from "formik";
import React from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";
import { useAuthStore } from "../store/useAuthStore";
import { loginSchema } from "../utils/validationSchemas";

const LoginScreen = () => {
  const navigation = useNavigation();
  const { login } = useAuthStore();
  const handleLogin = async (values: { email: string; password: string }) => {
    const success = await login(values.email, values.password);
    if (!success) {
      Alert.alert("Login unsucessfully", "Incorrect Email or Password!");
    }
  };
  return (
    <View style={styles.container}>
      <Image source={require("../assets/react-logo.png")} style={styles.logo} />
      <Text style={styles.title}>Welcome</Text>
      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={loginSchema}
        onSubmit={handleLogin}
      >
        {({ handleChange, handleSubmit, values, errors, touched }) => (
          <>
            <InputField
              icon="email"
              placeholder="Email"
              value={values.email}
              onChangeText={handleChange("email")}
              keyboardType="email-address"
              hasError={!!(touched.email && errors.email)}
            />
            {touched.email && errors.email && (
              <Text style={styles.error}>{errors.email}</Text>
            )}
            <InputField
              icon="lock"
              placeholder="Password"
              value={values.password}
              onChangeText={handleChange("password")}
              secureTextEntry
              hasError={!!(touched.password && errors.password)}
            />
            {touched.password && errors.password && (
              <Text style={styles.error}>{errors.password}</Text>
            )}
            <TouchableOpacity>
              <Text style={styles.forgot}>Forgot password?</Text>
            </TouchableOpacity>
            <PrimaryButton title="LOGIN" onPress={() => handleSubmit()} />
          </>
        )}
      </Formik>

      <Text style={styles.orLoginWith}>Or login with</Text>
      <View style={styles.lwContainer}>
        <Image source={require("../assets/fb.png")} style={styles.lwLogo} />
        <Image source={require("../assets/gg.png")} style={styles.lwLogo} />
      </View>

      <View style={styles.registerContainer}>
        <Text style={styles.registerText}>{"Don't"} have an account?</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("Register" as never)}
        >
          <Text style={styles.registerLink}> Register now!</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 50 },
  logo: {
    width: 100,
    height: 100,
    marginVertical: 10,
    alignSelf: "center",
    borderRadius: 50,
  },
  title: {
    alignSelf: "center",
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginVertical: 10,
  },
  forgot: {
    alignSelf: "flex-end",
    color: "#f64f5aff",
    marginBottom: 10,
    marginTop: 5,
  },
  registerLink: {
    color: "#007bff",
    fontWeight: "bold",
  },
  lwLogo: {
    width: 60,
    height: 60,
    borderRadius: 100,
    marginHorizontal: 10,
  },
  orLoginWith: {
    alignSelf: "center",
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginVertical: 20,
  },
  lwContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 15,
  },
  registerText: {
    fontSize: 15,
    color: "#333",
  },
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  error: { color: "red", fontSize: 13, marginLeft: 4, marginBottom: 5 },
});

export default LoginScreen;
