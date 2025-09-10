import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { LogOut, Save, User as UserIcon } from "lucide-react-native";

export default function FormHeader({ user, autoSaving, onLogout }) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 24,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#E5E7EB",
      }}
    >
      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: "#070728",
          }}
        >
          Diagnostic Form
        </Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginTop: 4,
          }}
        >
          <UserIcon size={14} color="#8E8E99" />
          <Text
            style={{
              fontSize: 14,
              color: "#8E8E99",
              marginLeft: 4,
              marginRight: 12,
            }}
          >
            {user?.username}
          </Text>
          {autoSaving && (
            <>
              <Save size={14} color="#22C55E" />
              <Text
                style={{
                  fontSize: 12,
                  color: "#22C55E",
                  marginLeft: 4,
                }}
              >
                Auto-saved
              </Text>
            </>
          )}
        </View>
      </View>

      <TouchableOpacity
        onPress={onLogout}
        style={{
          padding: 8,
          borderRadius: 8,
          backgroundColor: "#FEF2F2",
        }}
      >
        <LogOut size={20} color="#EF4444" />
      </TouchableOpacity>
    </View>
  );
}
