import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Alert, 
  Modal, 
  Pressable,
  Image
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Camera, X } from 'lucide-react-native';

export default function PhotoUpload({ 
  label, 
  value, 
  onValueChange, 
  error,
  style,
  multiple = false,
  maxPhotos = 2 
}) {
  const [showModal, setShowModal] = useState(false);

  const requestPermissions = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Sorry, we need camera permissions to make this work!'
      );
      return false;
    }
    return true;
  };

  const pickImage = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    setShowModal(false);

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      if (multiple) {
        const currentPhotos = value || [];
        const newPhotos = result.assets.map(asset => asset.uri);
        const totalPhotos = [...currentPhotos, ...newPhotos].slice(0, maxPhotos);
        onValueChange(totalPhotos);
      } else {
        const newPhotoUri = result.assets[0].uri;
        onValueChange(newPhotoUri);
      }
    } else {
      console.log('Image picking canceled'); // Debug
    }
  };

  const removePhoto = (indexToRemove) => {
    if (multiple) {
      const updatedPhotos = value.filter((_, index) => index !== indexToRemove);
      onValueChange(updatedPhotos.length > 0 ? updatedPhotos : null);
    } else {
      onValueChange(null);
    }
  };

  const renderPhotos = () => {
    if (!value) {
      return null;
    }

    const photos = multiple ? value : [value];
    
    return (
      <View style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 12,
        gap: 12
      }}>
        {photos.map((photo, index) => (
          <View key={index} style={{ position: 'relative' }}>
            <Image
              source={{ uri: photo }}
              style={{
                width: 100,
                height: 100,
                borderRadius: 8
              }}
              resizeMode="cover"
            />
            <TouchableOpacity
              onPress={() => removePhoto(index)}
              style={{
                position: 'absolute',
                top: -8,
                right: -8,
                width: 24,
                height: 24,
                borderRadius: 12,
                backgroundColor: '#EF4444',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        ))}
      </View>
    );
  };

  const canAddMore = multiple ? (!value || value.length < maxPhotos) : !value;
  console.log('Can add more:', canAddMore, 'Value:', value); // Debug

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
          {multiple && ` (up to ${maxPhotos})`}
        </Text>
      )}
      
      {canAddMore && (
        <TouchableOpacity
          onPress={() => setShowModal(true)}
          style={{
            borderWidth: 2,
            borderColor: error ? '#EF4444' : '#E5E7EB',
            borderStyle: 'dashed',
            borderRadius: 12,
            paddingVertical: 24,
            paddingHorizontal: 16,
            alignItems: 'center',
            backgroundColor: '#FAFAFA'
          }}
        >
          <View style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: '#F0F9FF',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 12
          }}>
            <Camera size={24} color="#0EA5E9" />
          </View>
          
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: '#070728',
            textAlign: 'center',
            marginBottom: 4
          }}>
            Add Photo
          </Text>
          
          <Text style={{
            fontSize: 14,
            color: '#8E8E99',
            textAlign: 'center'
          }}>
            Take a photo
          </Text>
        </TouchableOpacity>
      )}

      {renderPhotos()}
      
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

      {/* Source Selection Modal */}
      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <Pressable 
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'flex-end'
          }}
          onPress={() => setShowModal(false)}
        >
          <View style={{
            backgroundColor: '#FFFFFF',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            paddingBottom: 34
          }}>
            <View style={{
              paddingHorizontal: 20,
              paddingVertical: 20,
              borderBottomWidth: 1,
              borderBottomColor: '#E5E7EB'
            }}>
              <Text style={{
                fontSize: 18,
                fontWeight: '600',
                color: '#070728',
                textAlign: 'center'
              }}>
                Add Photo
              </Text>
            </View>
            
            <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
              <TouchableOpacity
                onPress={() => pickImage()}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 16,
                  borderBottomWidth: 1,
                  borderBottomColor: '#F5F5F5'
                }}
              >
                <View style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: '#F0F9FF',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 16
                }}>
                  <Camera size={20} color="#0EA5E9" />
                </View>
                <Text style={{
                  fontSize: 16,
                  color: '#070728'
                }}>
                  Take Photo
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}