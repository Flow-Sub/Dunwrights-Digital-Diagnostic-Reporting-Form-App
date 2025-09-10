import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView,
  Modal,
  TextInput,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Plus, Users, LogOut, X, User, Mail, Lock } from 'lucide-react-native';
import useAuthStore from '@/store/authStore';

export default function AdminDashboard() {
  const insets = useSafeAreaInsets();
  const { logout, createTechnician, getTechnicians, user } = useAuthStore();
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const technicians = getTechnicians();

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Valid email is required';
    }
    
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateTechnician = async () => {
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      const result = createTechnician(formData.username, formData.email, formData.password);
      
      if (result.success) {
        Alert.alert('Success', 'Technician account created successfully');
        setShowCreateModal(false);
        setFormData({ username: '', email: '', password: '' });
        setErrors({});
      } else {
        Alert.alert('Error', result.error);
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/login');
          }
        }
      ]
    );
  };

  return (
    <View style={{ 
      flex: 1, 
      backgroundColor: '#FFFFFF',
      paddingTop: insets.top 
    }}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB'
      }}>
        <View>
          <Text style={{
            fontSize: 24,
            fontWeight: '700',
            color: '#070728'
          }}>
            Admin Dashboard
          </Text>
          <Text style={{
            fontSize: 14,
            color: '#8E8E99',
            marginTop: 2
          }}>
            Welcome back, {user?.username}
          </Text>
        </View>
        
        <TouchableOpacity
          onPress={handleLogout}
          style={{
            padding: 8,
            borderRadius: 8,
            backgroundColor: '#FEF2F2'
          }}
        >
          <LogOut size={20} color="#EF4444" />
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1 }}>
        {/* Stats Cards */}
        <View style={{
          flexDirection: 'row',
          paddingHorizontal: 24,
          paddingTop: 24,
          marginBottom: 24
        }}>
          <View style={{
            flex: 1,
            backgroundColor: '#F0F9FF',
            borderRadius: 16,
            padding: 20,
            marginRight: 12
          }}>
            <View style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: '#0EA5E9',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 12
            }}>
              <Users size={20} color="#FFFFFF" />
            </View>
            <Text style={{
              fontSize: 24,
              fontWeight: '700',
              color: '#070728',
              marginBottom: 4
            }}>
              {technicians.length}
            </Text>
            <Text style={{
              fontSize: 12,
              color: '#8E8E99',
              fontWeight: '500'
            }}>
              TOTAL TECHNICIANS
            </Text>
          </View>
          
          <View style={{
            flex: 1,
            backgroundColor: '#F0FDF4',
            borderRadius: 16,
            padding: 20,
            marginLeft: 12
          }}>
            <View style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: '#22C55E',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 12
            }}>
              <Plus size={20} color="#FFFFFF" />
            </View>
            <Text style={{
              fontSize: 24,
              fontWeight: '700',
              color: '#070728',
              marginBottom: 4
            }}>
              Active
            </Text>
            <Text style={{
              fontSize: 12,
              color: '#8E8E99',
              fontWeight: '500'
            }}>
              SYSTEM STATUS
            </Text>
          </View>
        </View>

        {/* Actions */}
        <View style={{ paddingHorizontal: 24, marginBottom: 24 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: '#070728',
            marginBottom: 16
          }}>
            Actions
          </Text>
          
          <TouchableOpacity
            onPress={() => setShowCreateModal(true)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#070728',
              borderRadius: 12,
              padding: 16,
              marginBottom: 12
            }}
          >
            <Plus size={20} color="#FFFFFF" />
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: '#FFFFFF',
              marginLeft: 12
            }}>
              Create New Technician Account
            </Text>
          </TouchableOpacity>
        </View>

        {/* Technicians List */}
        <View style={{ paddingHorizontal: 24 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: '#070728',
            marginBottom: 16
          }}>
            Technicians
          </Text>
          
          {technicians.map((tech, index) => (
            <View 
              key={tech.id}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: '#FAFAFA',
                borderRadius: 12,
                padding: 16,
                marginBottom: 12,
                borderWidth: 1,
                borderColor: '#E5E7EB'
              }}
            >
              <View style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: '#070728',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12
              }}>
                <User size={20} color="#FFFFFF" />
              </View>
              
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: '#070728',
                  marginBottom: 2
                }}>
                  {tech.username}
                </Text>
                <Text style={{
                  fontSize: 14,
                  color: '#8E8E99'
                }}>
                  {tech.email}
                </Text>
              </View>
              
              <View style={{
                backgroundColor: '#22C55E',
                borderRadius: 6,
                paddingHorizontal: 8,
                paddingVertical: 4
              }}>
                <Text style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: '#FFFFFF'
                }}>
                  ACTIVE
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Create Technician Modal */}
      <Modal
        visible={showCreateModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowCreateModal(false)}
      >
        <View style={{ 
          flex: 1, 
          backgroundColor: '#FFFFFF',
          paddingTop: insets.top 
        }}>
          {/* Modal Header */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 24,
            paddingVertical: 16,
            borderBottomWidth: 1,
            borderBottomColor: '#E5E7EB'
          }}>
            <Text style={{
              fontSize: 20,
              fontWeight: '700',
              color: '#070728'
            }}>
              Create Technician
            </Text>
            
            <TouchableOpacity
              onPress={() => {
                setShowCreateModal(false);
                setFormData({ username: '', email: '', password: '' });
                setErrors({});
              }}
              style={{
                padding: 8,
                borderRadius: 8,
                backgroundColor: '#F5F5F5'
              }}
            >
              <X size={20} color="#8E8E99" />
            </TouchableOpacity>
          </View>

          <ScrollView style={{ flex: 1, paddingHorizontal: 24, paddingTop: 24 }}>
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

            {/* Email Field */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '600',
                color: '#070728',
                marginBottom: 8
              }}>
                Email
              </Text>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 1,
                borderColor: errors.email ? '#EF4444' : '#E5E7EB',
                borderRadius: 12,
                paddingHorizontal: 16,
                backgroundColor: '#FAFAFA'
              }}>
                <Mail size={20} color="#8E8E99" />
                <TextInput
                  style={{
                    flex: 1,
                    paddingVertical: 16,
                    paddingLeft: 12,
                    fontSize: 16,
                    color: '#070728'
                  }}
                  placeholder="Enter email"
                  placeholderTextColor="#8E8E99"
                  value={formData.email}
                  onChangeText={(text) => {
                    setFormData(prev => ({ ...prev, email: text }));
                    if (errors.email) {
                      setErrors(prev => ({ ...prev, email: null }));
                    }
                  }}
                  autoCapitalize="none"
                  autoCorrect={false}
                  keyboardType="email-address"
                />
              </View>
              {errors.email && (
                <Text style={{
                  fontSize: 12,
                  color: '#EF4444',
                  marginTop: 4,
                  marginLeft: 4
                }}>
                  {errors.email}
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
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                />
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

            {/* Create Button */}
            <TouchableOpacity
              onPress={handleCreateTechnician}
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
                {loading ? 'Creating...' : 'Create Technician'}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}