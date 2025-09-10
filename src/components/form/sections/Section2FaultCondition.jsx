import React from "react";
import { View, Text, TextInput } from "react-native";
import PhotoUpload from "@/components/PhotoUpload";

export default function Section2FaultCondition({
  formData,
  updateFormData,
  errors,
}) {
  return (
    <View style={{ padding: 20 }}>
      <View style={{ marginBottom: 20 }}>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#070728",
            marginBottom: 8,
          }}
        >
          Fault Description *
        </Text>
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: errors.faultDescription ? "#EF4444" : "#E5E7EB",
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 16,
            fontSize: 16,
            color: "#070728",
            backgroundColor: "#FAFAFA",
            minHeight: 100,
            textAlignVertical: "top",
          }}
          placeholder="Describe the fault condition in detail..."
          placeholderTextColor="#8E8E99"
          value={formData.faultDescription}
          onChangeText={(text) => updateFormData("faultDescription", text)}
          multiline
        />
        {errors.faultDescription && (
          <Text
            style={{
              fontSize: 12,
              color: "#EF4444",
              marginTop: 4,
              marginLeft: 4,
            }}
          >
            {errors.faultDescription}
          </Text>
        )}
      </View>

      <PhotoUpload
        label="Photo of Motor Installation *"
        value={formData.motorInstallationPhoto}
        onValueChange={(value) =>
          updateFormData("motorInstallationPhoto", value)
        }
        error={errors.motorInstallationPhoto}
      />
    </View>
  );
}
