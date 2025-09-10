import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { CheckSquare, Square } from "lucide-react-native";

export default function CheckboxInput({ label, value, onValueChange, style }) {
  return (
    <TouchableOpacity
      onPress={() => onValueChange(!value)}
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          paddingVertical: 12,
          paddingHorizontal: 16,
          backgroundColor: "#FAFAFA",
          borderRadius: 12,
          borderWidth: 1,
          borderColor: "#E5E7EB",
          marginBottom: 12,
        },
        style,
      ]}
    >
      {value ? (
        <CheckSquare size={20} color="#070728" />
      ) : (
        <Square size={20} color="#8E8E99" />
      )}
      <Text
        style={{
          fontSize: 16,
          color: "#070728",
          marginLeft: 12,
          flex: 1,
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}
