import React from "react";
import { View, Text, TextInput } from "react-native";
import ToggleSwitch from "@/components/ToggleSwitch";
import PhotoUpload from "@/components/PhotoUpload";

export default function Section7SmokeAlarm({
  formData,
  updateSmokeAlarm,
}) {
  if (
    formData.propertyTenanted !== true ||
    formData.tenantsAvailable !== true ||
    formData.accessGranted !== true
  ) {
    return (
      <View style={{ padding: 20 }}>
        <Text
          style={{
            fontSize: 14,
            color: "#8E8E99",
            textAlign: "center",
            fontStyle: "italic",
          }}
        >
          This section is only available when tenants are available and access
          is granted.
        </Text>
      </View>
    );
  }

  return (
    <View style={{ padding: 20 }}>
      {Array.from({ length: formData.numberOfSmokeAlarms }, (_, index) => (
        <View
          key={index}
          style={{
            backgroundColor: "#F9FAFB",
            borderRadius: 12,
            padding: 16,
            marginBottom: 20,
            borderWidth: 1,
            borderColor: "#E5E7EB",
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#070728",
              marginBottom: 16,
            }}
          >
            Smoke Alarm {index + 1}
          </Text>

          <View style={{ marginBottom: 16 }}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: "#070728",
                marginBottom: 8,
              }}
            >
              Location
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
                backgroundColor: "#FFFFFF",
              }}
              placeholder="Enter location"
              placeholderTextColor="#8E8E99"
              value={formData.smokeAlarms[index]?.location || ""}
              onChangeText={(text) =>
                updateSmokeAlarm(index, "location", text)
              }
            />
          </View>

          <View style={{ marginBottom: 16 }}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: "#070728",
                marginBottom: 8,
              }}
            >
              Replacement date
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
                backgroundColor: "#FFFFFF",
              }}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#8E8E99"
              value={formData.smokeAlarms[index]?.replacementDate || ""}
              onChangeText={(text) =>
                updateSmokeAlarm(index, "replacementDate", text)
              }
            />
          </View>

          <ToggleSwitch
            label="Working"
            value={formData.smokeAlarms[index]?.working}
            onValueChange={(value) =>
              updateSmokeAlarm(index, "working", value)
            }
          />

          <PhotoUpload
            label="Photo"
            value={formData.smokeAlarms[index]?.photo}
            onValueChange={(value) => updateSmokeAlarm(index, "photo", value)}
          />

          <ToggleSwitch
            label="Replacement needed?"
            value={formData.smokeAlarms[index]?.replacementNeeded}
            onValueChange={(value) =>
              updateSmokeAlarm(index, "replacementNeeded", value)
            }
          />

          <ToggleSwitch
            label="Confirmation statement: compliance with standards"
            value={formData.smokeAlarms[index]?.complianceConfirmed}
            onValueChange={(value) =>
              updateSmokeAlarm(index, "complianceConfirmed", value)
            }
          />
        </View>
      ))}
    </View>
  );
}
