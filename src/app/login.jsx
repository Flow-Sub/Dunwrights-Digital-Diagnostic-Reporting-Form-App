import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform 
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Lock, User, Eye, EyeOff } from 'lucide-react-native';
import useAuthStore from '@/store/authStore';
import { Image } from 'react-native';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { login } = useAuthStore();
  
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }
    
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      const result = login(formData.username, formData.password);
      
      if (result.success) {
        // Navigation will happen automatically via index.jsx
        if (result.role === 'admin') {
          router.replace('/admin/dashboard');
        } else {
          router.replace('/technician/form');
        }
      } else {
        Alert.alert('Login Failed', result.error);
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={{ 
        flex: 1, 
        backgroundColor: '#FFFFFF',
        paddingTop: insets.top 
      }}>
        <StatusBar style="dark" />
        
        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={{ 
            paddingHorizontal: 24, 
            paddingTop: 60,
            paddingBottom: 40,
            alignItems: 'center'
          }}>
            <Image
              source={{ uri: "data:image/jpeg;base64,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" }} // <-- Add your base64 image link here
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                marginBottom: 24,
              }}
            />
            
            <Text style={{
              fontSize: 32,
              fontWeight: '700',
              color: '#070728',
              textAlign: 'center',
              marginBottom: 8
            }}>
              Dunwrights Gate
            </Text>
            
            <Text style={{
              fontSize: 16,
              color: '#8E8E99',
              textAlign: 'center'
            }}>
              Diagnostic System
            </Text>
          </View>

          {/* Login Form */}
          <View style={{ 
            flex: 1, 
            paddingHorizontal: 24,
            paddingTop: 20
          }}>
            {/* Username Field */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#070728',
                marginBottom: 8
              }}>
                Username
              </Text>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 1,
                borderColor: errors.username ? '#EF4444' : '#E5E7EB',
                borderRadius: 12,
                paddingHorizontal: 16,
                backgroundColor: '#FAFAFA'
              }}>
                <User size={20} color="#8E8E99" />
                <TextInput
                  style={{
                    flex: 1,
                    paddingVertical: 16,
                    paddingLeft: 12,
                    fontSize: 16,
                    color: '#070728'
                  }}
                  placeholder="Enter username"
                  placeholderTextColor="#8E8E99"
                  value={formData.username}
                  onChangeText={(text) => {
                    setFormData(prev => ({ ...prev, username: text }));
                    if (errors.username) {
                      setErrors(prev => ({ ...prev, username: null }));
                    }
                  }}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
              {errors.username && (
                <Text style={{
                  fontSize: 12,
                  color: '#EF4444',
                  marginTop: 4,
                  marginLeft: 4
                }}>
                  {errors.username}
                </Text>
              )}
            </View>

            {/* Password Field */}
            <View style={{ marginBottom: 32 }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#070728',
                marginBottom: 8
              }}>
                Password
              </Text>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 1,
                borderColor: errors.password ? '#EF4444' : '#E5E7EB',
                borderRadius: 12,
                paddingHorizontal: 16,
                backgroundColor: '#FAFAFA'
              }}>
                <Lock size={20} color="#8E8E99" />
                <TextInput
                  style={{
                    flex: 1,
                    paddingVertical: 16,
                    paddingLeft: 12,
                    fontSize: 16,
                    color: '#070728'
                  }}
                  placeholder="Enter password"
                  placeholderTextColor="#8E8E99"
                  value={formData.password}
                  onChangeText={(text) => {
                    setFormData(prev => ({ ...prev, password: text }));
                    if (errors.password) {
                      setErrors(prev => ({ ...prev, password: null }));
                    }
                  }}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={{ padding: 4 }}
                >
                  {showPassword ? (
                    <EyeOff size={20} color="#8E8E99" />
                  ) : (
                    <Eye size={20} color="#8E8E99" />
                  )}
                </TouchableOpacity>
              </View>
              {errors.password && (
                <Text style={{
                  fontSize: 12,
                  color: '#EF4444',
                  marginTop: 4,
                  marginLeft: 4
                }}>
                  {errors.password}
                </Text>
              )}
            </View>

            {/* Login Button */}
            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              style={{
                backgroundColor: loading ? '#8E8E99' : '#070728',
                borderRadius: 12,
                paddingVertical: 16,
                alignItems: 'center',
                marginBottom: 24
              }}
            >
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: '#FFFFFF'
              }}>
                {loading ? 'Signing In...' : 'Sign In'}
              </Text>
            </TouchableOpacity>

            {/* Demo Credentials */}
            <View style={{
              backgroundColor: '#F5F5F5',
              borderRadius: 12,
              padding: 16,
              marginBottom: 20
            }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#070728',
                marginBottom: 12,
                textAlign: 'center'
              }}>
                Demo Credentials
              </Text>
              <View style={{ marginBottom: 8 }}>
                <Text style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: '#8E8E99',
                  marginBottom: 4
                }}>
                  Admin:
                </Text>
                <Text style={{
                  fontSize: 12,
                  color: '#070728'
                }}>
                  Username: admin, Password: admin123
                </Text>
              </View>
              <View>
                <Text style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: '#8E8E99',
                  marginBottom: 4
                }}>
                  Technician:
                </Text>
                <Text style={{
                  fontSize: 12,
                  color: '#070728'
                }}>
                  Username: tech1, Password: tech123
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}