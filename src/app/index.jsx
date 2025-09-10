import { useEffect } from "react";
import { View } from "react-native";
import { Redirect } from "expo-router";
import useAuthStore from "@/store/authStore";

export default function Index() {
  const { isAuthenticated, role } = useAuthStore();

  // If not authenticated, go to login
  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  // If authenticated, route based on role
  if (role === "admin") {
    return <Redirect href="/admin/dashboard" />;
  } else if (role === "technician") {
    return <Redirect href="/technician/form" />;
  }

  // Fallback
  return <Redirect href="/login" />;
}
