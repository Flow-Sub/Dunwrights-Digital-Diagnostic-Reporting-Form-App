import React, { useState } from "react";
import { View, Text, TouchableOpacity, Dimensions } from "react-native";
import { Canvas, Path } from "@shopify/react-native-skia";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { useSharedValue, runOnJS } from "react-native-reanimated";
import { RotateCcw } from "lucide-react-native";

const { width: screenWidth } = Dimensions.get("window");

export default function SignaturePad({
  label,
  value,
  onValueChange,
  error,
  style,
}) {
  const [paths, setPaths] = useState([]);
  const currentPath = useSharedValue("");
  const isDrawing = useSharedValue(false);

  const height = 200;
  const width = screenWidth - 48; // Account for padding

  const updatePaths = (newPaths) => {
    setPaths(newPaths);
    // Convert paths to signature data for validation
    onValueChange(
      newPaths.length > 0 ? { paths: newPaths, timestamp: Date.now() } : null,
    );
  };

  const panGesture = Gesture.Pan()
    .onStart((event) => {
      isDrawing.value = true;
      const newPath = `M${event.x},${event.y}`;
      currentPath.value = newPath;
    })
    .onUpdate((event) => {
      if (isDrawing.value) {
        currentPath.value += ` L${event.x},${event.y}`;
      }
    })
    .onEnd(() => {
      if (isDrawing.value && currentPath.value) {
        runOnJS(updatePaths)([...paths, currentPath.value]);
        currentPath.value = "";
        isDrawing.value = false;
      }
    });

  const clearSignature = () => {
    setPaths([]);
    onValueChange(null);
    currentPath.value = "";
  };

  return (
    <View style={[{ marginBottom: 16 }, style]}>
      {label && (
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#070728",
            marginBottom: 8,
          }}
        >
          {label}
        </Text>
      )}

      <View
        style={{
          borderWidth: 1,
          borderColor: error ? "#EF4444" : "#E5E7EB",
          borderRadius: 12,
          backgroundColor: "#FAFAFA",
          overflow: "hidden",
        }}
      >
        {/* Canvas Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 16,
            paddingVertical: 12,
            backgroundColor: "#F9FAFB",
            borderBottomWidth: 1,
            borderBottomColor: "#E5E7EB",
          }}
        >
          <Text
            style={{
              fontSize: 14,
              color: "#8E8E99",
            }}
          >
            Sign here
          </Text>

          <TouchableOpacity
            onPress={clearSignature}
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 6,
              backgroundColor: paths.length > 0 ? "#FEF2F2" : "#F5F5F5",
            }}
            disabled={paths.length === 0}
          >
            <RotateCcw
              size={16}
              color={paths.length > 0 ? "#EF4444" : "#8E8E99"}
            />
            <Text
              style={{
                fontSize: 12,
                color: paths.length > 0 ? "#EF4444" : "#8E8E99",
                marginLeft: 4,
              }}
            >
              Clear
            </Text>
          </TouchableOpacity>
        </View>

        {/* Signature Canvas */}
        <GestureDetector gesture={panGesture}>
          <View style={{ height, width, backgroundColor: "#FFFFFF" }}>
            <Canvas style={{ flex: 1 }}>
              {/* Render saved paths */}
              {paths.map((path, index) => (
                <Path
                  key={index}
                  path={path}
                  color="#070728"
                  style="stroke"
                  strokeWidth={2}
                  strokeCap="round"
                  strokeJoin="round"
                />
              ))}
            </Canvas>
          </View>
        </GestureDetector>

        {/* Canvas Footer */}
        <View
          style={{
            paddingHorizontal: 16,
            paddingVertical: 8,
            backgroundColor: "#F9FAFB",
            borderTopWidth: 1,
            borderTopColor: "#E5E7EB",
          }}
        >
          <Text
            style={{
              fontSize: 12,
              color: "#8E8E99",
              textAlign: "center",
            }}
          >
            Draw your signature above
          </Text>
        </View>
      </View>

      {error && (
        <Text
          style={{
            fontSize: 12,
            color: "#EF4444",
            marginTop: 4,
            marginLeft: 4,
          }}
        >
          {error}
        </Text>
      )}
    </View>
  );
}
