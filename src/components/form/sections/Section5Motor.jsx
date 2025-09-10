import React from "react";
import { View, Text, TextInput } from "react-native";
import ToggleSwitch from "@/components/ToggleSwitch";
import CheckboxInput from "@/components/form/CheckboxInput";
import PhotoUpload from "@/components/PhotoUpload";
import { SAFETY_DEVICE_OPTIONS } from "@/utils/formConstants";

export default function Section5Motor({
  formData,
  updateFormData,
  updateSafetyDeviceResult,
}) {
  return (
    <View style={{ padding: 20 }}>
      <ToggleSwitch
        label="Ants visible in system?"
        value={formData.antsVisible}
        onValueChange={(value) => updateFormData("antsVisible", value)}
      />

      <ToggleSwitch
        label="Ant deterrent left in system?"
        value={formData.antDeterrentLeft}
        onValueChange={(value) => updateFormData("antDeterrentLeft", value)}
      />

      <CheckboxInput
        label="Test system"
        value={formData.testSystem}
        onValueChange={(value) => updateFormData("testSystem", value)}
      />

      <CheckboxInput
        label="Lubricate as required"
        value={formData.lubricateRequired}
        onValueChange={(value) => updateFormData("lubricateRequired", value)}
      />

      <CheckboxInput
        label="Test racking and all fixings if required"
        value={formData.testRackingFixings}
        onValueChange={(value) => updateFormData("testRackingFixings", value)}
      />

      <ToggleSwitch
        label="Replacement racking required?"
        value={formData.replacementRackingRequired}
        onValueChange={(value) =>
          updateFormData("replacementRackingRequired", value)
        }
      />

      {formData.replacementRackingRequired === true && (
        <View style={{ marginBottom: 20 }}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#070728",
              marginBottom: 8,
            }}
          >
            Lengths required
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
            placeholder="Enter length"
            placeholderTextColor="#8E8E99"
            value={formData.lengthsRequired}
            onChangeText={(text) => updateFormData("lengthsRequired", text)}
            keyboardType="numeric"
          />
        </View>
      )}

      <CheckboxInput
        label="Check force margins and adjust if required"
        value={formData.checkForceMargins}
        onValueChange={(value) => updateFormData("checkForceMargins", value)}
      />

      <CheckboxInput
        label="Check remote operation"
        value={formData.checkRemoteOperation}
        onValueChange={(value) => updateFormData("checkRemoteOperation", value)}
      />

      <ToggleSwitch
        label="Test safety devices"
        value={formData.testSafetyDevices}
        onValueChange={(value) => updateFormData("testSafetyDevices", value)}
      />

      {formData.testSafetyDevices === true && (
        <View>
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#070728",
              marginBottom: 16,
            }}
          >
            Safety devices (select all that apply):
          </Text>

          {SAFETY_DEVICE_OPTIONS.map((device) => (
            <View key={device.value}>
              <CheckboxInput
                label={device.label}
                value={formData.safetyDevices.includes(device.value)}
                onValueChange={(checked) => {
                  if (checked) {
                    updateFormData("safetyDevices", [
                      ...formData.safetyDevices,
                      device.value,
                    ]);
                  } else {
                    updateFormData(
                      "safetyDevices",
                      formData.safetyDevices.filter((d) => d !== device.value)
                    );
                  }
                }}
              />

              {formData.safetyDevices.includes(device.value) && (
                <View style={{ marginLeft: 32, marginBottom: 16 }}>
                  <ToggleSwitch
                    label={`${device.label} result`}
                    value={formData.safetyDeviceResults[device.value]?.result}
                    onValueChange={(value) =>
                      updateSafetyDeviceResult(device.value, "result", value)
                    }
                    trueLabel="Pass"
                    falseLabel="Fail"
                  />

                  {formData.safetyDeviceResults[device.value]?.result ===
                    false && (
                    <ToggleSwitch
                      label="Item replaced?"
                      value={
                        formData.safetyDeviceResults[device.value]?.replaced
                      }
                      onValueChange={(value) =>
                        updateSafetyDeviceResult(
                          device.value,
                          "replaced",
                          value
                        )
                      }
                    />
                  )}
                </View>
              )}
            </View>
          ))}
        </View>
      )}

      <CheckboxInput
        label="Reprofile motor and test"
        value={formData.reprofileMotor}
        onValueChange={(value) => updateFormData("reprofileMotor", value)}
      />

      <View style={{ marginBottom: 20 }}>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#070728",
            marginBottom: 8,
          }}
        >
          Any noted damage/issues or repairs required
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
            minHeight: 100,
            textAlignVertical: "top",
          }}
          placeholder="Describe any damage or issues..."
          placeholderTextColor="#8E8E99"
          value={formData.damageIssuesRepairs}
          onChangeText={(text) => updateFormData("damageIssuesRepairs", text)}
          multiline
        />
      </View>

      <PhotoUpload
        label="Upload photos of damage/issues"
        value={formData.damagePhotos}
        onValueChange={(value) => updateFormData("damagePhotos", value)}
        multiple={true}
        maxPhotos={2}
      />
    </View>
  );
}
