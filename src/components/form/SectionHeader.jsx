import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { ChevronDown, ChevronUp } from "lucide-react-native";

export default function SectionHeader({ section, isExpanded, onPress, hasErrors }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 16,
        paddingHorizontal: 20,
        backgroundColor: isExpanded ? "#F0F9FF" : "#FAFAFA",
        borderBottomWidth: isExpanded ? 1 : 0,
        borderBottomColor: "#E5E7EB",
      }}
    >
      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: "#070728",
            marginBottom: 2,
          }}
        >
          {section.id}. {section.title}
        </Text>
        {section.required && (
          <Text
            style={{
              fontSize: 12,
              color: hasErrors ? "#EF4444" : "#8E8E99",
            }}
          >
            Required
          </Text>
        )}
      </View>

      {isExpanded ? (
        <ChevronUp size={20} color="#0EA5E9" />
      ) : (
        <ChevronDown size={20} color="#8E8E99" />
      )}
    </TouchableOpacity>
  );
}
