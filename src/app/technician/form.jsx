import React from "react";
import { View, ScrollView, TouchableOpacity, Text } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Send } from "lucide-react-native";

import useDiagnosticForm from "@/hooks/useDiagnosticForm";
import { SECTIONS } from "@/utils/formConstants";
import FormHeader from "@/components/form/FormHeader";
import SectionWrapper from "@/components/form/SectionWrapper";
import SectionHeader from "@/components/form/SectionHeader";
import Section1ClientDetails from "@/components/form/sections/Section1ClientDetails";
import Section2FaultCondition from "@/components/form/sections/Section2FaultCondition";
import Section3Solar from "@/components/form/sections/Section3Solar";
import Section4Battery from "@/components/form/sections/Section4Battery";
import Section5Motor from "@/components/form/sections/Section5Motor";
import Section6Tenancy from "@/components/form/sections/Section6Tenancy";
import Section7SmokeAlarm from "@/components/form/sections/Section7SmokeAlarm";
import Section8Signature from "@/components/form/sections/Section8Signature";

const sectionComponentMap = {
  1: Section1ClientDetails,
  2: Section2FaultCondition,
  3: Section3Solar,
  4: Section4Battery,
  5: Section5Motor,
  6: Section6Tenancy,
  7: Section7SmokeAlarm,
  8: Section8Signature,
};

export default function DiagnosticForm() {
  const insets = useSafeAreaInsets();
  const {
    user,
    formStore,
    autoSaving,
    expandedSections,
    toggleSection,
    handleLogout,
    handleSubmit,
  } = useDiagnosticForm();

  const {
    formData,
    updateFormData,
    updateSmokeAlarm,
    updateSafetyDeviceResult,
    errors,
  } = formStore;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#FFFFFF",
        paddingTop: insets.top,
      }}
    >
      <StatusBar style="dark" />

      <FormHeader
        user={user}
        autoSaving={autoSaving}
        onLogout={handleLogout}
      />

      <ScrollView style={{ flex: 1 }}>
        {SECTIONS.map((section) => {
          const SectionComponent = sectionComponentMap[section.id];
          const isExpanded = expandedSections[section.id];
          const hasErrors = Object.keys(errors).some(key => {
              if(section.id === 1) return ['clientName', 'address', 'motorBrandModel'].includes(key);
              if(section.id === 2) return ['faultDescription', 'motorInstallationPhoto'].includes(key);
              if(section.id === 8) return ['technicianName', 'employeeNumber', 'signature'].includes(key);
              return false;
          });

          return (
            <SectionWrapper key={section.id}>
              <SectionHeader
                section={section}
                isExpanded={isExpanded}
                onPress={() => toggleSection(section.id)}
                hasErrors={hasErrors}
              />
              {isExpanded && SectionComponent && (
                <SectionComponent
                  formData={formData}
                  updateFormData={updateFormData}
                  errors={errors}
                  updateSmokeAlarm={updateSmokeAlarm}
                  updateSafetyDeviceResult={updateSafetyDeviceResult}
                />
              )}
            </SectionWrapper>
          );
        })}

        <View
          style={{
            padding: 24,
            paddingBottom: insets.bottom + 24,
          }}
        >
          <TouchableOpacity
            onPress={handleSubmit}
            style={{
              backgroundColor: "#070728",
              borderRadius: 12,
              paddingVertical: 16,
              alignItems: "center",
              flexDirection: "row",
              justifyContent: "center",
            }}
          >
            <Send size={20} color="#FFFFFF" />
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#FFFFFF",
                marginLeft: 8,
              }}
            >
              Submit Diagnostic Form
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
