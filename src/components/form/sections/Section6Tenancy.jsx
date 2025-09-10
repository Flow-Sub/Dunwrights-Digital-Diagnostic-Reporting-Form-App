import React from "react";
import { View, Text, TextInput } from "react-native";
import ToggleSwitch from "@/components/ToggleSwitch";

export default function Section6Tenancy({ formData, updateFormData }) {
  return (
    <View style={{ padding: 20 }}>
      <ToggleSwitch
        label="Is the property tenanted?"
        value={formData.propertyTenanted}
        onValueChange={(value) => updateFormData("propertyTenanted", value)}
      />

      {formData.propertyTenanted === true && (
        <View>
          <ToggleSwitch
            label="Are the tenants available?"
            value={formData.tenantsAvailable}
            onValueChange={(value) => updateFormData("tenantsAvailable", value)}
          />

          {formData.tenantsAvailable === true && (
            <View>
              <ToggleSwitch
                label="Access granted?"
                value={formData.accessGranted}
                onValueChange={(value) =>
                  updateFormData("accessGranted", value)
                }
              />

              {formData.accessGranted === true && (
                <View style={{ marginBottom: 20 }}>
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "600",
                      color: "#070728",
                      marginBottom: 8,
                    }}
                  >
                    Number of smoke alarms (1-10)
                  </Text>
                  <TextInput
                    style={{
                      borderWidth: 1,
                      borderColor: "#E5E7EB",
                      borderRadius: 12,
                      paddingHorizontal: 16,
                      paddingVertical: 16,
                      fontSize: 16,
                      color: "#070728",
                      backgroundColor: "#FAFAFA",
                    }}
                    placeholder="Enter number"
                    placeholderTextColor="#8E8E99"
                    value={formData.numberOfSmokeAlarms.toString()}
                    onChangeText={(text) => {
                      const num = parseInt(text) || 1;
                      updateFormData(
                        "numberOfSmokeAlarms",
                        Math.min(10, Math.max(1, num))
                      );
                    }}
                    keyboardType="numeric"
                  />
                </View>
              )}
            </View>
          )}
        </View>
      )}
    </View>
  );
}
