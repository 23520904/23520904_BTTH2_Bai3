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
import { registerSchema } from "../utils/validationSchemas";

const RegisterScreen = () => {
  const navigation = useNavigation();
  const { register } = useAuthStore();
  const handleRegister = async (values: {
    username: string;
    email: string;
    password: string;
    confirm: string;
  }) => {
    try {
      await register({
        username: values.username,
        email: values.email,
        password: values.password,
      });
      Alert.alert("Successful", "Account created");
      navigation.navigate("Login" as never);
    } catch (error: any) {
      Alert.alert("Error", error.message || "Invalid Email!");
    }
  };
  return (
    <View style={styles.container}>
      <Image source={require("../assets/react-logo.png")} style={styles.logo} />
      <Text style={styles.title}>Create New Account</Text>
      <Formik
        initialValues={{
          username: "",
          email: "",
          password: "",
          confirm: "",
        }}
        validationSchema={registerSchema}
        onSubmit={handleRegister}
      >
        {({ handleChange, handleSubmit, values, errors, touched }) => (
          <>
            <InputField
              icon="person"
              placeholder="Enter username"
              value={values.username}
              onChangeText={handleChange("username")}
              hasError={!!(touched.username && errors.username)}
            />
            {touched.username && errors.username && (
              <Text style={styles.error}>{errors.username}</Text>
            )}
            <InputField
              icon="email"
              placeholder="Enter email"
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
              placeholder="Enter password"
              value={values.password}
              onChangeText={handleChange("password")}
              secureTextEntry
              hasError={!!(touched.password && errors.password)}
            />
            {touched.password && errors.password && (
              <Text style={styles.error}>{errors.password}</Text>
            )}
            <InputField
              icon="lock"
              placeholder="Confirm password"
              value={values.confirm}
              onChangeText={handleChange("confirm")}
              secureTextEntry
              hasError={!!(touched.confirm && errors.confirm)}
            />
            {touched.confirm && errors.confirm && (
              <Text style={styles.error}>{errors.confirm}</Text>
            )}
            <PrimaryButton title="CREATE" onPress={() => handleSubmit()} />
          </>
        )}
      </Formik>
      <View style={styles.loginContainer}>
        <Text style={styles.loginText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate("Login" as never)}>
          <Text style={styles.loginLink}>Login now!</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 50,
  },
  logo: {
    width: 100,
    height: 100,
    alignSelf: "center",
    borderRadius: 50,
    marginBottom: 15,
  },
  title: {
    alignSelf: "center",
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginVertical: 10,
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  loginText: {
    color: "#333",
    fontSize: 15,
  },
  loginLink: {
    color: "#007bff",
    fontWeight: "bold",
  },
  error: { color: "red", fontSize: 13, marginLeft: 4, marginBottom: 5 },
});
export default RegisterScreen;
