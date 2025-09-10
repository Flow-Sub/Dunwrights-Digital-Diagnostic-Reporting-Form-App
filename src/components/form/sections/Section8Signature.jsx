import React from "react";
import { View, Text, TextInput } from "react-native";
import { Clock, MapPin } from "lucide-react-native";
import SignaturePad from "@/components/SignaturePad";

export default function Section8Signature({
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
          Technician name *
        </Text>
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: errors.technicianName ? "#EF4444" : "#E5E7EB",
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 16,
            fontSize: 16,
            color: "#070728",
            backgroundColor: "#FAFAFA",
          }}
          placeholder="Enter technician name"
          placeholderTextColor="#8E8E99"
          value={formData.technicianName}
          onChangeText={(text) => updateFormData("technicianName", text)}
        />
        {errors.technicianName && (
          <Text
            style={{
              fontSize: 12,
              color: "#EF4444",
              marginTop: 4,
              marginLeft: 4,
            }}
          >
            {errors.technicianName}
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
          Employee number *
        </Text>
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: errors.employeeNumber ? "#EF4444" : "#E5E7EB",
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 16,
            fontSize: 16,
            color: "#070728",
            backgroundColor: "#FAFAFA",
          }}
          placeholder="Enter employee number"
          placeholderTextColor="#8E8E99"
          value={formData.employeeNumber}
          onChangeText={(text) => updateFormData("employeeNumber", text)}
        />
        {errors.employeeNumber && (
          <Text
            style={{
              fontSize: 12,
              color: "#EF4444",
              marginTop: 4,
              marginLeft: 4,
            }}
          >
            {errors.employeeNumber}
          </Text>
        )}
      </View>

      <View
        style={{
          backgroundColor: "#F9FAFB",
          borderRadius: 12,
          padding: 16,
          marginBottom: 20,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <Clock size={16} color="#8E8E99" />
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: "#070728",
              marginLeft: 8,
            }}
          >
            Date & Time
          </Text>
        </View>
        <Text
          style={{
            fontSize: 14,
            color: "#8E8E99",
          }}
        >
          {new Date(formData.dateTime).toLocaleString()}
        </Text>
      </View>

      {formData.location && (
        <View
          style={{
            backgroundColor: "#F9FAFB",
            borderRadius: 12,
            padding: 16,
            marginBottom: 20,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <MapPin size={16} color="#8E8E99" />
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: "#070728",
                marginLeft: 8,
              }}
            >
              Location
            </Text>
          </View>
          <Text
            style={{
              fontSize: 14,
              color: "#8E8E99",
            }}
          >
            Lat: {formData.location.latitude.toFixed(6)}, Lng:{" "}
            {formData.location.longitude.toFixed(6)}
          </Text>
        </View>
      )}

      <SignaturePad
        label="Digital signature *"
        value={formData.signature}
        onValueChange={(value) => updateFormData("signature", value)}
        error={errors.signature}
      />
    </View>
  );
}
