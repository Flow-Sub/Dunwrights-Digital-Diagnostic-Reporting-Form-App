import React from "react";
import { View, Text, TextInput } from "react-native";
import CheckboxInput from "@/components/form/CheckboxInput";
import ToggleSwitch from "@/components/ToggleSwitch";

export default function Section3Solar({ formData, updateFormData }) {
  return (
    <View style={{ padding: 20 }}>
      <CheckboxInput
        label="Clean panel"
        value={formData.cleanPanel}
        onValueChange={(value) => updateFormData("cleanPanel", value)}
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
          Solar panel voltage - motor connected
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
          placeholder="Enter voltage"
          placeholderTextColor="#8E8E99"
          value={formData.solarPanelVoltageMotorConnected}
          onChangeText={(text) =>
            updateFormData("solarPanelVoltageMotorConnected", text)
          }
          keyboardType="numeric"
        />
      </View>

      <View style={{ marginBottom: 20 }}>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#070728",
            marginBottom: 8,
          }}
        >
          Panel voltage no motor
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
          placeholder="Enter voltage"
          placeholderTextColor="#8E8E99"
          value={formData.panelVoltageNoMotor}
          onChangeText={(text) => updateFormData("panelVoltageNoMotor", text)}
          keyboardType="numeric"
        />
      </View>

      <ToggleSwitch
        label="Charge regulator operation"
        value={formData.chargeRegulatorOperation}
        onValueChange={(value) =>
          updateFormData("chargeRegulatorOperation", value)
        }
      />

      {formData.chargeRegulatorOperation === false && (
        <ToggleSwitch
          label="Charge Regulator – replacement installed"
          value={formData.chargeRegulatorReplacementInstalled}
          onValueChange={(value) =>
            updateFormData("chargeRegulatorReplacementInstalled", value)
          }
        />
      )}

      {formData.chargeRegulatorReplacementInstalled === true && (
        <View style={{ marginBottom: 20 }}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#070728",
              marginBottom: 8,
            }}
          >
            Replacement details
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
            placeholder="Enter replacement details"
            placeholderTextColor="#8E8E99"
            value={formData.chargeRegulatorReplacementDetails}
            onChangeText={(text) =>
              updateFormData("chargeRegulatorReplacementDetails", text)
            }
            multiline
          />
        </View>
      )}
    </View>
  );
}
