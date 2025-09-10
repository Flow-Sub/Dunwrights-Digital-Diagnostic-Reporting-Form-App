import React from "react";
import { View } from "react-native";

export default function SectionWrapper({ children }) {
  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        marginHorizontal: 16,
        marginTop: 16,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "#E5E7EB",
      }}
    >
      {children}
    </View>
  );
}
