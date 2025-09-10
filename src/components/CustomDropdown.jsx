import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Modal, 
  ScrollView, 
  Pressable 
} from 'react-native';
import { ChevronDown, Check } from 'lucide-react-native';

export default function CustomDropdown({ 
  label, 
  value, 
  onValueChange, 
  options = [], 
  placeholder = 'Select an option',
  error,
  style 
}) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find(option => option.value === value);

  const handleSelect = (optionValue) => {
    onValueChange(optionValue);
    setIsOpen(false);
  };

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
      
      <TouchableOpacity
        onPress={() => setIsOpen(true)}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderWidth: 1,
          borderColor: error ? '#EF4444' : '#E5E7EB',
          borderRadius: 12,
          paddingHorizontal: 16,
          paddingVertical: 16,
          backgroundColor: '#FAFAFA'
        }}
      >
        <Text style={{
          fontSize: 16,
          color: selectedOption ? '#070728' : '#8E8E99'
        }}>
          {selectedOption ? selectedOption.label : placeholder}
        </Text>
        
        <ChevronDown 
          size={20} 
          color="#8E8E99" 
          style={{ 
            transform: [{ rotate: isOpen ? '180deg' : '0deg' }] 
          }} 
        />
      </TouchableOpacity>
      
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

      {/* Options Modal */}
      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <Pressable 
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'center',
            alignItems: 'center'
          }}
          onPress={() => setIsOpen(false)}
        >
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            maxHeight: 400,
            width: '90%',
            maxWidth: 320
          }}>
            <View style={{
              paddingHorizontal: 20,
              paddingVertical: 16,
              borderBottomWidth: 1,
              borderBottomColor: '#E5E7EB'
            }}>
              <Text style={{
                fontSize: 18,
                fontWeight: '600',
                color: '#070728',
                textAlign: 'center'
              }}>
                {label || 'Select Option'}
              </Text>
            </View>
            
            <ScrollView style={{ maxHeight: 280 }}>
              {options.map((option, index) => (
                <TouchableOpacity
                  key={option.value}
                  onPress={() => handleSelect(option.value)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingHorizontal: 20,
                    paddingVertical: 16,
                    borderBottomWidth: index < options.length - 1 ? 1 : 0,
                    borderBottomColor: '#F5F5F5'
                  }}
                >
                  <Text style={{
                    fontSize: 16,
                    color: '#070728',
                    flex: 1
                  }}>
                    {option.label}
                  </Text>
                  
                  {value === option.value && (
                    <Check size={20} color="#22C55E" />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}