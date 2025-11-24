import { object, ref, string } from "yup";

export const loginSchema = object().shape({
  email: string().email("Invalid email").required("Please enter email"),
  password: string()
    .min(6, "Password must be at least 6 characters long")
    .required("Please enter password"),
});

export const registerSchema = object().shape({
  username: string()
    .min(3, "Username must at least 6 characters long")
    .required("Please enter username"),
  email: string().email("Invalid email").required("Please enter email"),
  password: string()
    .min(6, "Password must be at least 6 characters long")
    .required("Please enter password"),
  confirm: string()
    .oneOf([ref("password"), ""], "Confirm password doesn't match")
    .required("Please confirm password"),
});
