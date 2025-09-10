import { useState, useEffect } from "react";
import { Alert } from "react-native";
import { router } from "expo-router";
import * as Location from "expo-location";
import useAuthStore from "@/store/authStore";
import useFormStore from "@/store/formStore";
import { SECTIONS } from "@/utils/formConstants";

export default function useDiagnosticForm() {
  const { logout, user } = useAuthStore();
  const formStore = useFormStore();
  const { formData, updateFormData, validateSection, resetForm } = formStore;

  const [expandedSections, setExpandedSections] = useState({ 1: true });
  const [autoSaving, setAutoSaving] = useState(false);

  // Auto-save effect
  useEffect(() => {
    const interval = setInterval(() => {
      if (
        Object.values(formData).some(
          (value) => value !== "" && value !== null && value !== false
        )
      ) {
        setAutoSaving(true);
        setTimeout(() => setAutoSaving(false), 1000);
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [formData]);

  // Auto-fill technician name effect
  useEffect(() => {
    if (user?.username && !formData.technicianName) {
      updateFormData("technicianName", user.username);
    }
  }, [user, formData.technicianName, updateFormData]);

  // Location effect
  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status === "granted") {
          const location = await Location.getCurrentPositionAsync({});
          updateFormData("location", {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            timestamp: Date.now(),
          });
        }
      } catch (error) {
        console.log("Error getting location:", error);
      }
    })();
  }, [updateFormData]);

  const toggleSection = (sectionId) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout? Any unsaved changes will be lost.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => {
            logout();
            router.replace("/login");
          },
        },
      ]
    );
  };

  const handleSubmit = () => {
    const requiredSections = SECTIONS.filter((s) => s.required).map((s) => s.id);
    let allValid = true;

    for (const sectionId of requiredSections) {
      if (!validateSection(sectionId)) {
        allValid = false;
        setExpandedSections((prev) => ({ ...prev, [sectionId]: true }));
      }
    }

    if (!allValid) {
      Alert.alert(
        "Validation Error",
        "Please complete all required fields before submitting."
      );
      return;
    }

    Alert.alert(
      "Submit Form",
      "Are you sure you want to submit this diagnostic form?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Submit",
          onPress: () => {
            Alert.alert("Success", "Diagnostic form submitted successfully!", [
              {
                text: "OK",
                onPress: () => {
                  resetForm();
                  router.replace("/technician/form");
                },
              },
            ]);
          },
        },
      ]
    );
  };

  return {
    user,
    formStore,
    autoSaving,
    expandedSections,
    toggleSection,
    handleLogout,
    handleSubmit,
  };
}
