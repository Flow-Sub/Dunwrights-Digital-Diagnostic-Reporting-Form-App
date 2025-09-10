import React from "react";
import { View, Text, TextInput } from "react-native";
import CustomDropdown from "@/components/CustomDropdown";
import ToggleSwitch from "@/components/ToggleSwitch";
import {
  BATTERY_TYPE_OPTIONS,
  BATTERY_CONDITION_OPTIONS,
} from "@/utils/formConstants";

export default function Section4Battery({ formData, updateFormData }) {
  return (
    <View style={{ padding: 20 }}>
      <CustomDropdown
        label="Type of battery"
        value={formData.batteryType}
        onValueChange={(value) => updateFormData("batteryType", value)}
        options={BATTERY_TYPE_OPTIONS}
        placeholder="Select battery type"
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
          Battery voltage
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
          value={formData.batteryVoltage}
          onChangeText={(text) => updateFormData("batteryVoltage", text)}
          keyboardType="numeric"
        />
      </View>

      <ToggleSwitch
        label="Battery load"
        value={formData.batteryLoad}
        onValueChange={(value) => updateFormData("batteryLoad", value)}
        trueLabel="Pass"
        falseLabel="Fail"
      />

      <CustomDropdown
        label="Battery condition"
        value={formData.batteryCondition}
        onValueChange={(value) => updateFormData("batteryCondition", value)}
        options={BATTERY_CONDITION_OPTIONS}
        placeholder="Select condition"
      />

      {(formData.batteryCondition === "weak" ||
        formData.batteryCondition === "fail") && (
        <ToggleSwitch
          label="Batteries replaced"
          value={formData.batteriesReplaced}
          onValueChange={(value) => updateFormData("batteriesReplaced", value)}
        />
      )}
    </View>
  );
}
