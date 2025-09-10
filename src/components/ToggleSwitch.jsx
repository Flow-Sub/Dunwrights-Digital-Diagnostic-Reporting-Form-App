import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';

export default function ToggleSwitch({ 
  value, 
  onValueChange, 
  label,
  trueLabel = 'Yes',
  falseLabel = 'No',
  error,
  style 
}) {
  return (
    <View style={[{ marginBottom: 16 }, style]}>
      {label && (
        <Text style={{
          fontSize: 14,
          fontWeight: '600',
          color: '#070728',
          marginBottom: 8
        }}>
          {label}
        </Text>
      )}
      
      <View style={{
        flexDirection: 'row',
        borderRadius: 12,
        backgroundColor: '#F5F5F5',
        padding: 4,
        borderWidth: 1,
        borderColor: error ? '#EF4444' : '#E5E7EB'
      }}>
        <TouchableOpacity
          onPress={() => onValueChange(true)}
          style={{
            flex: 1,
            paddingVertical: 12,
            paddingHorizontal: 16,
            borderRadius: 8,
            backgroundColor: value === true ? '#070728' : 'transparent',
            alignItems: 'center'
          }}
        >
          <Text style={{
            fontSize: 14,
            fontWeight: '600',
            color: value === true ? '#FFFFFF' : '#8E8E99'
          }}>
            {trueLabel}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={() => onValueChange(false)}
          style={{
            flex: 1,
            paddingVertical: 12,
            paddingHorizontal: 16,
            borderRadius: 8,
            backgroundColor: value === false ? '#070728' : 'transparent',
            alignItems: 'center'
          }}
        >
          <Text style={{
            fontSize: 14,
            fontWeight: '600',
            color: value === false ? '#FFFFFF' : '#8E8E99'
          }}>
            {falseLabel}
          </Text>
        </TouchableOpacity>
      </View>
      
      {error && (
        <Text style={{
          fontSize: 12,
          color: '#EF4444',
          marginTop: 4,
          marginLeft: 4
        }}>
          {error}
        </Text>
      )}
    </View>
  );
}