import { View, Text, ScrollView, Pressable, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppStore } from '@/store/appStore';
import { useAuthStore } from '@/store/authStore';
import { useState } from 'react';

const DRIVER_MENU = [
  { id: '1', icon: 'person-outline', label: 'პირადი ინფორმაცია', route: '#' },
  { id: '2', icon: 'car-sport-outline', label: 'ავტომობილის ინფორმაცია', route: '/(driver)/profile/vehicle' },
  { id: '3', icon: 'shield-checkmark-outline', label: 'დადასტურების სტატუსი', route: '/(driver)/profile/verification' },
  { id: '4', icon: 'map-outline', label: 'სამუშაო რეგიონები', route: '#' },
];

const SUPPORT_MENU = [
  { id: '5', icon: 'headset-outline', label: 'დახმარების ცენტრი', route: '/(driver)/profile/support' },
  { id: '6', icon: 'document-text-outline', label: 'წესები და პირობები', route: '#' },
];

export default function DriverProfileScreen() {
  const insets = useSafeAreaInsets();
  const clearRole = useAppStore((s) => s.clearRole);
  const { user, logout } = useAuthStore();
  
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleLogout = async () => {
    await logout();
    clearRole();
    router.replace('/(public)/welcome');
  };

  return (
    <View className="flex-1 bg-surface-secondary">
      {/* Header Profile Info */}
      <View
        className="bg-brand-900 px-6 pb-6 shadow-md"
        style={{ paddingTop: insets.top + 8 }}
      >
        <Text className="text-xl font-bold text-white mb-6">პროფილი</Text>
        <View className="flex-row items-center">
           <View className="h-16 w-16 items-center justify-center rounded-full bg-white/20 mr-4 border border-white/30">
             <Text className="text-2xl font-bold text-white">
               {user?.name?.[0]?.toUpperCase() || 'D'}
             </Text>
           </View>
           <View className="flex-1">
             <Text className="text-xl font-bold text-white mb-1">{user?.name || 'დავით კაპანაძე'}</Text>
             <Text className="text-sm text-brand-200 mb-2">+995 5xx xx xx xx</Text>
             
             <View className="flex-row">
               <View className="rounded-md bg-success border border-success-200 px-2 py-0.5 mr-2 shadow-sm">
                 <Text className="text-[10px] font-bold text-white uppercase tracking-wider">აქტიური</Text>
               </View>
               <View className="rounded-md bg-white/20 px-2 py-0.5">
                 <Text className="text-[10px] font-bold text-white tracking-wider">რეიტინგი: 4.9</Text>
               </View>
             </View>
           </View>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-4 pt-6"
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom + 100, 120) }}
        showsVerticalScrollIndicator={false}
      >
        
        {/* Main Settings Group */}
        <Text className="text-sm font-bold text-charcoal-lighter uppercase tracking-wider mb-2 ml-2">ანგარიშის მართვა</Text>
        <View className="mb-6 rounded-2xl border border-surface-border bg-white overflow-hidden shadow-sm">
          {DRIVER_MENU.map((item, index) => (
            <Pressable
              key={item.id}
              onPress={() => item.route !== '#' && router.push(item.route as any)}
              className={`flex-row items-center px-4 py-4 active:bg-surface-tertiary ${
                index < DRIVER_MENU.length - 1 ? 'border-b border-surface-border' : ''
              }`}
            >
              <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-brand-50">
                <Ionicons name={item.icon as any} size={20} color="#0F2B5B" />
              </View>
              <Text className="flex-1 text-base text-charcoal font-medium">{item.label}</Text>
              
              {item.id === '3' && (
                <Ionicons name="warning" size={18} color="#D97706" className="mr-2" style={{marginRight: 8}} />
              )}
              <Ionicons name="chevron-forward" size={18} color="#CBD5E1" />
            </Pressable>
          ))}
        </View>

        {/* Preferences Group */}
        <Text className="text-sm font-bold text-charcoal-lighter uppercase tracking-wider mb-2 ml-2">პარამეტრები</Text>
        <View className="mb-6 rounded-2xl border border-surface-border bg-white overflow-hidden shadow-sm">
            <View className="flex-row items-center px-4 py-4">
              <View className="flex-row items-center flex-1">
                 <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-brand-50">
                   <Ionicons name="notifications-outline" size={20} color="#0F2B5B" />
                 </View>
                 <View>
                    <Text className="text-base text-charcoal font-medium">შეტყობინებები</Text>
                    <Text className="text-xs text-charcoal-lighter mt-0.5">ახალი შეკვეთებისთვის</Text>
                 </View>
              </View>
              <Switch 
                 value={notificationsEnabled}
                 onValueChange={setNotificationsEnabled}
                 trackColor={{ false: '#E2E8F0', true: '#10B981' }}
                 thumbColor="#FFFFFF"
              />
            </View>
        </View>

        {/* Support Group */}
        <Text className="text-sm font-bold text-charcoal-lighter uppercase tracking-wider mb-2 ml-2">დახმარება</Text>
        <View className="mb-6 rounded-2xl border border-surface-border bg-white overflow-hidden shadow-sm">
          {SUPPORT_MENU.map((item, index) => (
            <Pressable
              key={item.id}
              onPress={() => item.route !== '#' && router.push(item.route as any)}
              className={`flex-row items-center px-4 py-4 active:bg-surface-tertiary ${
                index < SUPPORT_MENU.length - 1 ? 'border-b border-surface-border' : ''
              }`}
            >
              <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-surface-secondary">
                <Ionicons name={item.icon as any} size={20} color="#475569" />
              </View>
              <Text className="flex-1 text-base text-charcoal font-medium">{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color="#CBD5E1" />
            </Pressable>
          ))}
        </View>

        {/* Logout */}
        <Pressable
          onPress={handleLogout}
          className="flex-row items-center justify-center rounded-2xl border border-danger-light bg-danger-50 py-4 mt-2 mb-4 active:bg-danger-100"
        >
          <Ionicons name="log-out-outline" size={22} color="#EF4444" />
          <Text className="ml-2 text-base font-bold text-danger-dark">პროფილიდან გასვლა</Text>
        </Pressable>

        <Text className="text-center text-xs text-charcoal-lighter mb-8">მზიდავი ვერსია 1.0.0 (მძღოლი)</Text>
      </ScrollView>
    </View>
  );
}
