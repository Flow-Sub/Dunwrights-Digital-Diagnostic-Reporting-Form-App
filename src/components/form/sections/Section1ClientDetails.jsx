import React from "react";
import { View, Text, TextInput } from "react-native";

export default function Section1ClientDetails({
  formData,
  updateFormData,
  errors,
}) {
  return (
    <View style={{ padding: 20 }}>
      {/* Company Header */}
      <View
        style={{
          backgroundColor: "#F9FAFB",
          borderRadius: 12,
          padding: 16,
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: "#070728",
            textAlign: "center",
            marginBottom: 8,
          }}
        >
          Dunwrights Gate Diagnostics
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: "#8E8E99",
            textAlign: "center",
            marginBottom: 4,
          }}
        >
          Email: info@dunwrights.com | ABN: 12 345 678 901
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: "#8E8E99",
            textAlign: "center",
          }}
        >
          Phone: (02) 1234 5678
        </Text>
      </View>

      {/* Client Details */}
      <View style={{ marginBottom: 20 }}>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#070728",
            marginBottom: 8,
          }}
        >
          Client Name *
        </Text>
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: errors.clientName ? "#EF4444" : "#E5E7EB",
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 16,
            fontSize: 16,
            color: "#070728",
            backgroundColor: "#FAFAFA",
          }}
          placeholder="Enter client name"
          placeholderTextColor="#8E8E99"
          value={formData.clientName}
          onChangeText={(text) => updateFormData("clientName", text)}
        />
        {errors.clientName && (
          <Text
            style={{
              fontSize: 12,
              color: "#EF4444",
              marginTop: 4,
              marginLeft: 4,
            }}
          >
            {errors.clientName}
          </Text>
        )}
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
          Address *
        </Text>
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: errors.address ? "#EF4444" : "#E5E7EB",
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 16,
            fontSize: 16,
            color: "#070728",
            backgroundColor: "#FAFAFA",
          }}
          placeholder="Enter property address"
          placeholderTextColor="#8E8E99"
          value={formData.address}
          onChangeText={(text) => updateFormData("address", text)}
          multiline
        />
        {errors.address && (
          <Text
            style={{
              fontSize: 12,
              color: "#EF4444",
              marginTop: 4,
              marginLeft: 4,
            }}
          >
            {errors.address}
          </Text>
        )}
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
          Date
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
          value={formData.date}
          onChangeText={(text) => updateFormData("date", text)}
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
          Motor Brand and Model *
        </Text>
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: errors.motorBrandModel ? "#EF4444" : "#E5E7EB",
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 16,
            fontSize: 16,
            color: "#070728",
            backgroundColor: "#FAFAFA",
          }}
          placeholder="Enter motor brand and model"
          placeholderTextColor="#8E8E99"
          value={formData.motorBrandModel}
          onChangeText={(text) => updateFormData("motorBrandModel", text)}
        />
        {errors.motorBrandModel && (
          <Text
            style={{
              fontSize: 12,
              color: "#EF4444",
              marginTop: 4,
              marginLeft: 4,
            }}
          >
            {errors.motorBrandModel}
          </Text>
        )}
      </View>
    </View>
  );
}
